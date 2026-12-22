// data/estudio_laboral.js
// Material de estudio guiado — Área Laboral (MIC-II)
// Fuente: ME_MIC-2_Laboral.docx / Laboral.md
// Estructura compatible con app.js → loadStudyArea('laboral')

export const estudioLaboral = {
  titulo: 'Material de Estudio — Diagnóstico de Riesgo Suicida en el Ámbito Laboral',
  area: 'laboral',
  fuente: 'ME_MIC-2_Laboral.docx',
  tarjetas: [
    // ==================== CAPÍTULO 1 ====================
    {
      id: 'LAB-T01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Magnitud mundial, Américas y fundamentos teóricos',
      pagina: '2',
      contenido: `• Magnitud global: Más de 720.000 personas mueren por suicidio cada año; tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
• Fenómeno multicausal: Convergen dimensiones biológicas, psicológicas, sociales y culturales.
  - Durkheim (1897): debilitamiento de los lazos de integración y regulación social (anomia laboral, pérdida de pertenencia colectiva).
  - Joiner (2005) (Teoría Interpersonal): pertenencia frustrada y percepción de ser una carga para otros (observable tras despidos, licencias prolongadas o pérdida de rol productivo).
• Panorama regional y nacional: Las Américas constituyen la única región de la OMS con incremento sostenido de mortalidad por suicidio desde el año 2000, superando las 100.000 muertes anuales (OPS, 2025). En Chile, la tasa se mantiene entre las más altas de la OCDE y afecta significativamente a hombres adultos y personas mayores (OECD, 2025).`
    },
    {
      id: 'LAB-T02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Licencias médicas por salud mental y condiciones de trabajo (2025)',
      pagina: '2-3',
      contenido: `• Participación de trastornos mentales: En 2025, los trastornos mentales y del comportamiento constituyeron el 30,9 % de todas las licencias médicas emitidas en Chile, seguidas por trastornos musculoesqueléticos (17,5 %) y enfermedades respiratorias (14,3 %) (SUSESO).
• Volumen del sistema: Se registraron 7.016.470 licencias médicas en 2025 (baja de > 1 millón respecto de 2024, transversal en Fonasa, Isapres, sector público y privado).
• Distribución extendida: El peso del 30,9 % se explica principalmente por el elevado número de trabajadores distintos que utiliza al menos una licencia de salud mental, más que por un grupo reducido con licencias repetidas.
• Determinantes laborales: La sobrecarga laboral, la inseguridad contractual y el bajo apoyo organizacional deterioran el bienestar psicológico e incrementan la vulnerabilidad frente a la conducta suicida (Amiri & Khan, 2026).`
    },
    {
      id: 'LAB-T03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Epidemiología nacional: suicidios en el trabajo y sectores críticos',
      pagina: '3',
      contenido: `• Suicidios en el lugar de trabajo (2018–2023): De los 11.435 suicidios registrados en Chile, el 1,8 % ocurrió en el lugar de trabajo (204 casos), sin que exista evidencia judicial que permita afirmar que todos se originaron por acoso laboral (Universidad San Sebastián, 2025).
• Condición ocupacional e ingresos: Un 22,1 % de quienes fallecieron por suicidio estaba desempleado (cesante o jubilado) y un 77,9 % tenía empleo; entre los ocupados predominaban trabajos de bajos ingresos: construcción, obreros y trabajadores agrícolas (Medwave, 2023).
• Educación y minería en Chile:
  - Docentes: Más del 75 % de los centros educativos chilenos presenta alto riesgo psicosocial según resultados del CEAL-SM/SUSESO (Diario Constitucional, 2025).
  - Minería: Alta frecuencia de depresión asociada a turnos, distanciamiento familiar y separaciones conyugales, lo que puede derivar en accidentes laborales graves o suicidio (SciELO, 2024).`
    },
    {
      id: 'LAB-T04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Metaanálisis de factores laborales y ocupaciones de mayor riesgo',
      pagina: '3-4',
      contenido: `• Metaanálisis de 10 estudios sobre factores laborales asociados al suicidio:
  - Depresión (19,3 %) y acoso moral o bullying (16,1 %).
  - Ausencia de ocio (12,9 %), estrés (9,6 %), sobrecarga profesional (9,6 %) y accidentes laborales (9,6 %).
  - Síndrome de burnout (6,4 %), aislamiento social (6,4 %), conflictos familia-trabajo (6,4 %) y falta de autonomía (3,2 %).
• Ocupaciones con mayor riesgo:
  - Policías, fuerzas armadas y de orden: alta presión operacional, exposición frecuente a muerte/trauma y acceso directo a armamento.
  - Profesionales de la salud (médicos y enfermería): alto riesgo ocupacional reconocido por la OMS por desgaste emocional, turnos y acceso a fármacos.
  - Operarios, limpiadores, operadores de máquinas y trabajadores agrícolas: riesgo elevado por aislamiento social, precariedad y bajo apoyo organizacional.`
    },
    {
      id: 'LAB-T05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Marco normativo: Circular 3873 SUSESO, Ley Karin y ejes OMS',
      pagina: '4-5',
      contenido: `• Circular N° 3873 de la SUSESO (publicada 6/08/2025; vigente desde 1/12/2025): Incorpora al Compendio de Normas de la Ley N° 16.744 el N° 19 sobre asistencia técnica para disminuir el riesgo de suicidio en el trabajo:
  - Entidades empleadoras: deben gestionar riesgos psicosociales y aplicar un protocolo de prevención contra la violencia y el acoso.
  - Organismos administradores (mutualidades e IST): deben difundir principios preventivos, elaborar material de apoyo y entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo.
• Ley N° 20.607 y Ley N° 21.643 (Ley Karin): Sancionan el acoso laboral, sexual y la violencia en el trabajo (eliminando el requisito de reiteración para configurar acoso laboral), exigen protocolos preventivos obligatorios y reconocen el suicidio como desenlace posible de entornos laborales tóxicos.
• Estrategia Nacional 2025–2034 (MINSAL) y 4 ejes OMS: 1) cambio organizacional para reducir estrés laboral; 2) desestigmatización; 3) detección temprana; 4) intervención y tratamiento apropiados, equilibrando continuidad operativa con cuidado humano.`
    },
    {
      id: 'LAB-T06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Vigilancia obligatoria: Protocolo MINSAL, CEAL-SM/SUSESO e ISO 45003',
      pagina: '5',
      contenido: `• Protocolo de Vigilancia de Riesgos Psicosociales Laborales (MINSAL, 2013; actualizado 2017 y 2023): Hace obligatoria la medición e intervención para eliminar o mitigar factores de riesgo psicosocial, violencia y acoso en los centros de trabajo.
• CEAL-SM/SUSESO (vigente desde el 1 de enero de 2023 en reemplazo del SUSESO/ISTAS21): Cuestionario oficial chileno validado con 54 preguntas y 12 dimensiones de riesgo psicosocial (más 34 preguntas de caracterización). Si arroja riesgo alto, obliga a ejecutar un plan de intervención organizacional con fiscalización de organismo administrador.
• Guía Metodológica del Sistema de Gestión de Riesgos Psicosociales Laborales (SUSESO, junio 2025, 2.ª versión): Establece gobernanza y requisitos técnicos graduales.
• ISO 45003:2021: Primer estándar internacional dedicado a la gestión de la salud y seguridad psicológica en el trabajo dentro de un sistema SST (brinda orientaciones, no requisitos certificables aislados).`
    },
    {
      id: 'LAB-T07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.2 Datos clave 1–8 (Epidemiología y normativa laboral)',
      pagina: '5-6',
      contenido: `• Dato 1: > 720.000 muertes anuales por suicidio en el mundo; 3.ª causa de muerte en 15–29 años (OMS, 2025).
• Dato 2: Trastornos mentales representaron el 30,9 % de todas las licencias médicas en Chile en 2025 (SUSESO).
• Dato 3: Entre 2018 y 2023, 1,8 % de los suicidios en Chile (204 de 11.435) ocurrió en el lugar de trabajo (USS, 2025).
• Dato 4: 22,1 % estaba desempleado y 77,9 % ocupado; entre ocupados predominaban construcción, obreros y agricultura (Medwave, 2023).
• Dato 5: > 75 % de los centros educativos chilenos presenta alto riesgo psicosocial según CEAL-SM/SUSESO (Diario Constitucional, 2025).
• Dato 6: Metaanálisis laboral: depresión (19,3 %), acoso (16,1 %), falta de ocio (12,9 %), estrés (9,6 %), sobrecarga (9,6 %), burnout (6,4 %), aislamiento (6,4 %) y falta de autonomía (3,2 %).
• Dato 7: Circular N° 3873 SUSESO (vigente 1/12/2025) obliga a empleadores a gestionar FRPSL/acoso y a mutualidades/IST a dar atención psicológica temprana a testigos de suicidio laboral.
• Dato 8: Cuatro ejes OMS en el trabajo: cambio organizacional, desestigmatización, detección temprana e intervención/tratamiento apropiados.`
    },
    {
      id: 'LAB-T08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.2 Datos clave 9–15 (Instrumentos, leyes, Hospital del Trabajador y *4141)',
      pagina: '6-7',
      contenido: `• Dato 9: Medición e intervención de FRPSL son obligatorias en Chile según Protocolo MINSAL (2013, act. 2017 y 2023).
• Dato 10: CEAL-SM/SUSESO tiene 54 preguntas y 12 dimensiones de riesgo psicosocial; obligatorio desde el 1 de enero de 2023.
• Dato 11: ISO 45003:2021 es el primer estándar internacional sobre gestión de salud psicológica y seguridad en el trabajo.
• Dato 12: Ley 20.607 define acoso laboral como agresión u hostigamiento que cause menoscabo, maltrato o humillación.
• Dato 13: Ley 21.643 (Ley Karin) fortaleció la prevención de violencia y acoso laboral, reconociendo el suicidio como posible efecto de entornos tóxicos.
• Dato 14: En el Hospital del Trabajador de Santiago (abril 2024 – abril 2025), 7,3 % de las urgencias (577 de 7.936) involucró conducta suicida, y entre hospitalizados por diagnóstico primario de salud mental, el 91,3 % se vinculó a riesgo suicida.
• Dato 15: Línea *4141 funciona 24/7 y debe coordinarse con SAMU, Carabineros y Bomberos para continuidad de cuidados (MINSAL).`
    },
    {
      id: 'LAB-T09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.3 Protocolo de diagnóstico laboral en 9 pasos (Pasos 1 a 5)',
      pagina: '7-8',
      contenido: `Objeto propio: la organización del trabajo como entorno de riesgo y de protección.
• Paso 1. Delimitar el objeto y nivel de análisis: Centro de trabajo, área, turno, grupo ocupacional (docentes, salud, operarios, faena aislada) o caso individual en contexto laboral; identificar detonante (intento, suicidio, alza de licencias, solicitud CPHS, aplicación CEAL-SM).
• Paso 2. Revisar datos institucionales: Licencias médicas (patrón, diagnósticos, duración, turno), accidentes/incidentes, rotación, ausentismo, denuncias Ley 20.607/Ley Karin, resultados CEAL-SM/SUSESO y protocolos activados. Advertencia: licencias no capturan malestar no certificado; denuncias no capturan acoso silenciado.
• Paso 3. Leer clima laboral y relaciones organizacionales: Calidad de liderazgo, justicia organizacional, claridad de rol, seguridad psicológica (¿se puede pedir ayuda sin represalias?), apoyo entre pares, cultura preventiva y respuesta ante crisis. Herramientas: CEAL-SM, grupos focales, entrevistas con supervisores y delegados CPHS, observación en terreno.
• Paso 4. Caracterizar factores y recursos en 5 dimensiones: Individuales, organizacionales (sobrecarga, autonomía, precariedad, turnos, acoso), del entorno (altura, maquinaria, sustancias), institucionales (protocolo crisis, enlace red salud, postvención) y recursos protectores (COC/IST, apoyo supervisión).
• Paso 5. Aplicar tamizaje con ruta de derivación: PHQ-9 ítem 9, C-SSRS (~5 min), burnout (MBI-GS, CBI), AUDIT/DAST. Regla operativa: un tamizaje sin ruta de derivación definida (responsable, plazo, destino COC/IST/mutual/urgencia) es una intervención fallida.`
    },
    {
      id: 'LAB-T10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.3 Protocolo de diagnóstico laboral en 9 pasos (Pasos 6 a 9)',
      pagina: '8-9',
      contenido: `• Paso 6. Formular nivel de riesgo laboral e hipótesis institucional: El nivel de riesgo no se formula solo por el trabajador, sino por la capacidad de la organización para contenerlo. La misma ideación pasiva conlleva menor riesgo en una empresa con protocolo activo, apoyo de supervisión y acceso a COC que en una faena aislada con estigma. La hipótesis nombra grupo/área, determinantes organizacionales, recursos y brechas críticas.
• Paso 7. Traducir en acciones institucionales priorizadas: Definir teoría de cambio («qué cambia»), responsable, recursos e indicador: instalar protocolo de crisis y postvención, capacitar supervisores y CPHS, ajustar carga/turnos/autonomía, coordinar COC/IST, resguardar medios en faena y adaptar puesto o jornada.
• Paso 8. Articular con red intersectorial y marco normativo: Mutualidades/IST (asistencia técnica, calificación Ley 16.744 y atención psicológica temprana a testigos según Circular 3873), COC/CESFAM (continuidad), SUSESO (fiscalización), CPHS/delegados de prevención y redes comunitarias. Verificar que la atención a testigos ocurra efectivamente con responsable de seguimiento.
• Paso 9. Documentar, reevaluar y ajustar: Registrar en plan de acción CEAL-SM/SUSESO, Reglamento Interno de Orden, Higiene y Seguridad (RIOHS), plan de prevención FRPSL y ficha laboral con línea base, indicadores y plazos; reevaluar anualmente o ante crisis/cambios.`
    },
    {
      id: 'LAB-T11',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.4 Diccionario operacional laboral (9 conceptos clave)',
      pagina: '9-10',
      contenido: `• Riesgo laboral: Vulnerabilidad determinada por interacción entre factores individuales, organizacionales, del entorno e institucionales. Acción: evaluar capacidad de contención de la organización, no solo puntaje individual.
• Factores de riesgo psicosocial (FRPSL): Condiciones de organización, contenido y realización de tarea que afectan salud mental. Acción: si CEAL-SM arroja alto riesgo, implementar medidas obligatorias según protocolo MINSAL.
• Acoso laboral: Agresión u hostigamiento que causa menoscabo, maltrato o humillación (Ley 20.607 / Ley Karin). Acción: factor directo de riesgo; activar protocolo legal, evaluar riesgo individual y coordinar con mutual/IST.
• Burnout: Agotamiento emocional, despersonalización y baja realización por estrés crónico. Acción: predictor independiente de ideación; no confundir con «cansancio» y aplicar C-SSRS.
• Precariedad contractual: Honorarios, subcontratación, plazos fijos encadenados, falta de protección social. Acción: factor de riesgo independiente; documentar e indagar barreras de acceso a salud.
• Ventana post-licencia: Período crítico tras licencia > 30 días o egreso hospitalario, especialmente sin adaptaciones. Acción: riesgo crítico; plan de retorno gradual, contacto con supervisor y evaluación a los 30, 60 y 90 días.
• Protocolo de crisis: Procedimiento para emergencias de salud mental, amenazas o intentos (Circular 3873). Acción: su ausencia es brecha institucional crítica prioritaria.
• Postvención laboral: Atención psicológica temprana a testigos (obligatoria por Circular 3873 vía mutual/IST), contención de contagio y comunicación responsable.
• CEAL-SM/SUSESO: Instrumento oficial (54 preguntas, 12 dimensiones); riesgo alto exige plan de intervención documentado.`
    },
    {
      id: 'LAB-T12',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.5 Interpretación de instrumentos en contexto laboral',
      pagina: '10',
      contenido: `• C-SSRS (~5 min): Evalúa severidad suicida gradual: 1) deseo de morir/no despertar; 2) pensamientos activos no específicos; 3) ideación activa con método sin plan ni intención; 4) ideación activa con intención sin plan específico; 5) ideación activa con plan específico e intención; 6) conducta suicida. Regla operativa: no es diagnóstico, es disparador de evaluación formal y derivación.
• PHQ-9 (Ítem 9): Pensamientos de muerte o autolesión. No diagnostica riesgo, pero abre la conversación en controles de salud ocupacional y obliga a aplicar C-SSRS.
• CEAL-SM/SUSESO: 54 preguntas y 12 dimensiones. No mide riesgo suicida individual, sino condiciones organizacionales que lo amplifican (sobrecarga, baja autonomía, acoso, bajo apoyo). Regla operativa: alto riesgo exige intervención organizacional, no solo derivación individual.
• Burnout (MBI-GS, CBI): Puntajes altos de agotamiento emocional y cinismo obligan a evaluar ideación suicida y revisar condiciones de puesto.
• AUDIT / DAST: Consumo problemático de alcohol/drogas es factor de riesgo consistente; obliga a evaluar riesgo suicida asociado.
• Regla transversal: Ninguna escala decide por el equipo. La escala ordena la pregunta; la decisión se toma triangularmente con observación del entorno, informantes colaterales (supervisor, delegado CPHS, pares), registros y capacidad real de derivación.`
    },
    {
      id: 'LAB-T13',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta 1 (VIN-LAB-001) — Empresa privada: reestructuración e inseguridad',
      pagina: '10-12',
      contenido: `• Contexto y relato (datos ficticios): Empresa financiera (800 trabajadores). Gerente comercial de 42 años (12 años en empresa, 5 en cargo directivo) con reestructuración anunciada (15 % despidos en 6 meses) y metas +20 % sin recursos. Insomnio, irritabilidad, anhedonia, ideación pasiva recurrente («mi familia estaría mejor sin mí»; piensa cómo hacerlo si nada cambia). Depresión mayor hace 3 años sin seguimiento; alcohol nocturno (2–3 copas). Examen mental: ánimo hipotímico, ideación pasiva tipo 2, insight parcial («no tengo tiempo para enfermarme»). PHQ-9 = 18 (ítem 9 = 2). Licencia de 15 días por «estrés laboral» sin derivación a COC.
• Protectores: Esposa involucrada que presiona consulta, hijos de 12 y 14 años como freno, respuesta previa a ISRS, acepta evaluación psiquiátrica y seguro complementario de salud mental (no activado).
• Hipótesis y resolución: Riesgo laboral ALTO por depresión recurrente, ideación pasiva persistente, estresor agudo (despido inminente), alcohol e insight parcial; licencia sin derivación a COC es oportunidad perdida; capacidad institucional parcial. Acciones: derivar a COC (< 72 h), activar seguro complementario, Plan de Seguridad con esposa, retirar medios del domicilio, plan de retorno con adaptaciones y vigilar riesgo de imitación en equipo directivo.`
    },
    {
      id: 'LAB-T14',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta 2 (VIN-LAB-002) — Servicio público: acoso vertical y precariedad',
      pagina: '12-13',
      contenido: `• Contexto y relato (datos ficticios): Servicio público regional (200 funcionarios). Administrativa de 38 años, contrata a honorarios renovada anualmente por 5 años. Jefa autoritaria: humillaciones públicas, tareas imposibles, vigilancia y amenazas de no renovación. Ideación pasiva recurrente («mejor no estar, nadie me extrañaría»). Depresión reactiva hace 2 años tras denuncia de acoso archivada; alta sin seguimiento. Vive sola cuidando a madre adulta mayor dependiente. Clima de «cultura del miedo», 5 salidas en 18 meses, testigos silenciosos. PHQ-9 = 16 (ítem 9 = 1), C-SSRS tipo 1, insight preservado. Licencia de 30 días sin derivación a COC.
• Protectores: Insight preservado, hermana como apoyo semanal, adherencia previa, sin consumo de sustancias y conocimiento de Ley 20.607.
• Hipótesis y resolución: Riesgo laboral MODERADO-ALTO por acoso crónico, precariedad contractual, ideación pasiva, aislamiento y sobrecarga de cuidado; capacidad institucional CRÍTICA porque la jefatura ejerce el acoso y archiva denuncias. Acciones: derivación a COC (< 72 h), C-SSRS y retiro de medios, denuncia protegida (Ley 20.607 / Ley Karin), intervención CEAL-SM con mutualidad/IST y SUSESO (Circular 3873), y resguardo de estabilidad contractual.`
    },
    {
      id: 'LAB-T15',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta 3 (VIN-LAB-003) — Docente: burnout severo y ventana post-licencia',
      pagina: '13-14',
      contenido: `• Contexto y relato (datos ficticios): Liceo municipal (1.200 estudiantes). Profesora de lenguaje de 52 años (28 años docencia, 15 en el liceo), licencia médica acumulada de 180 días (5 meses continuos) por trastorno mixto ansioso-depresivo severo. Burnout de 3 años (cursos de 42 alumnos, agresiones verbales de estudiantes/apoderados, sobrecarga administrativa). Tercer episodio depresivo mayor severo (venlafaxina 225 mg + quetiapina 150 mg + clonazepam 1 mg PRN, adherencia supervisada por hija). Antecedente familiar de depresión y alcoholismo. Ideación pasiva recurrente («pienso en no ir más, en que termine todo»), ánimo deprimido severo, lentitud psicomotora, insight parcial. PHQ-9 = 22 (ítem 9 = 2). Lista de espera de 8 semanas para COC.
• Protectores: Hijos adultos disuasorios, esposo presente, adherencia supervisada, psiquiatra tratante activo, excolegas en contacto y fe religiosa como freno.
• Hipótesis y resolución: Riesgo laboral ALTO por depresión severa recurrente, burnout crónico (> 75 % de escuelas chilenas tiene alto riesgo CEAL-SM), ideación persistente, insight parcial y gap de 8 semanas a COC. Ventana post-licencia es CRÍTICA. Acciones: derivación prioritaria a COC, Plan de Seguridad con hija y esposo, adaptaciones laborales (reducción de jornada/carga o reubicación) coordinadas con SLEP y mutualidad/IST, y seguimiento a 30, 60 y 90 días.`
    },
    {
      id: 'LAB-T16',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta 4 (VIN-LAB-004) — Faena aislada: turnos 14x14, medios y estigma',
      pagina: '14-16',
      contenido: `• Contexto y relato (datos ficticios): Faena minera austral, turno 14x14 (12 h/día). Operador de equipos pesados de 38 años, soltero, vive en campamento compartido. Consulta voluntaria por insomnio y ansiedad; ideación activa con plan condicional («si el próximo turno no mejora, me lanzo desde el cerro o me ahorco en la pieza»), acceso a cuerdas, altura y fármacos PRN. Intento previo hace 3 años con alta sin seguimiento a COC; AUDIT = 16 (binge en descansos), cannabis para dormir. Padres fallecidos, aislamiento familiar, metas crecientes, accidentes recientes y cultura «macho». Examen mental: ánimo hipotímico, ideación activa C-SSRS tipo 3, plan condicional, intención media-alta. PHQ-9 = 20 (ítem 9 = 3). Psicólogo visita 4 h/mes (ratio 1:300), línea *4141 visible, sin protocolo de post-incidente.
• Protectores: Compañeros alertaron al supervisor, supervisores capacitados en detección básica, seguro complementario no activado y paciente acepta ayuda («quiere dormir bien»).
• Hipótesis y resolución: Riesgo laboral CRÍTICO por ideación activa con plan condicional, acceso a medios de alta letalidad, intento previo sin seguimiento, aislamiento extremo, alcohol y ausencia de protocolo post-incidente. Acciones: retiro/resguardo inmediato de cuerdas, fármacos y acceso a altura; derivación urgente a COC/psiquiatría; Plan de Seguridad con supervisor y compañero; cambio de turno/función; instalar protocolo post-incidente (Circular 3873 SUSESO).`
    },

    // ==================== CAPÍTULO 2 ====================
    {
      id: 'LAB-T17',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.1 Qué observar sistemáticamente en la evaluación laboral (6 focos y señales)',
      pagina: '16-17',
      contenido: `Articula observación del contexto organizacional con reconstrucción biográfica en 6 focos:
1. Condiciones de trabajo y FRPSL: Modelos demanda-control (Karasek), esfuerzo-recompensa (Siegrist), demanda-recursos (Bakker y Demerouti) y las 12 dimensiones del CEAL-SM/SUSESO.
2. Trayectoria laboral y exposiciones: Antigüedad, patrón/duración/diagnósticos de licencias, accidentes, exposiciones tóxicas o psicosociales, denuncias y rotación.
3. Psicopatología actual en contexto laboral: Depresión/ansiedad vinculada al trabajo, burnout (agotamiento, cinismo, ineficacia), consumo asociado a turnos y síntomas psicóticos reactivos.
4. Factores psicosociales organizacionales: Liderazgo, apoyo de supervisores/pares, justicia organizacional, seguridad psicológica, violencia/acoso (Ley 20.607, Ley Karin), conflicto de rol y autonomía.
5. Factores extralaborales: Cargas familiares/cuidado, deudas, vivienda, red de apoyo y eventos vitales.
6. Vinculación laboral y proyecto vital: Sentido del trabajo, identidad profesional, transición al retiro y temor al desempleo.
• Señales de alerta (activan evaluación formal): desesperanza/carga, ideación de muerte/desaparición, NSSI, entrega de pertenencias/despedidas, aislamiento abrupto, caída de rendimiento, ausentismo, consumo creciente, insomnio severo, agitación/impulsividad e intento previo.`
    },
    {
      id: 'LAB-T18',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.1 Preguntas de evaluación y 2.2 Lista de chequeo mínima de 8 áreas',
      pagina: '17-18',
      contenido: `• Preguntas concretas en contexto laboral:
  - «¿Ha pensado que sería mejor no estar o no despertar?» / «¿Ha tenido pensamientos de quitarse la vida?»
  - «¿Ha pensado en algún método?» / «¿Tiene acceso a eso ahora, en el trabajo o en la casa?»
  - «¿Ha hecho algún intento previo?» / «¿Qué pasó después de ese intento?» / «¿Qué lo ha detenido hasta ahora?»
  - «¿Quién lo acompañaría si las cosas empeoraran esta noche?» / «¿Estaría dispuesto a firmar un plan de seguridad y entregar los medios letales que tenga a mano?» / «¿Ha dejado notas o regalado cosas?»
• Lista de chequeo mínima de 8 áreas obligatorias:
  1. Condiciones de trabajo y FRPSL (demanda-control, jornada, turnos, precariedad, CEAL-SM/SUSESO).
  2. Historia laboral y licencias (frecuencia, diagnósticos, duración, accidentes, denuncias, rotación).
  3. Red de apoyo laboral (supervisor, pares, justicia organizacional, canales Ley 20.607/Ley Karin, delegados CPHS).
  4. Tratamiento y adherencia (fármacos, psicoterapia, derivación COC/psiquiatría, lista de espera).
  5. Consumo de sustancias (AUDIT, benzodiacepinas, opioides, cannabis y relación con turnos).
  6. Capacidad laboral y juicio (comprensión de diagnóstico y competencia para decisiones laborales).
  7. Voluntad de seguridad laboral (acepta Plan de Seguridad, entrega medios, contactos 24/7: *4141, COC, IST, mutual).
  8. Factores protectores laborales (sentido del trabajo, proyecto, apoyo supervisión/pares, estabilidad).
• Regla operativa: Si falta cualquiera de las 8 áreas, el diagnóstico laboral es INCOMPLETO y debe cerrarse consultando registros SUSESO, informantes colaterales o al organismo administrador.`
    },
    {
      id: 'LAB-T19',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.3 Formulación diferencial del riesgo laboral y reglas «si ocurre X, entonces Y»',
      pagina: '18',
      contenido: `• Criterios por nivel de riesgo laboral:
  - Bajo: malestar laboral sin ideación, red adecuada, condiciones manejables, insight preservado.
  - Moderado: ideación pasiva, estresores identificables, red parcial, insight preservado, sin plan ni medios.
  - Alto: ideación activa sin plan concreto, factores severos (acoso, burnout severo, precariedad extrema), intento previo, consumo de riesgo, insight parcial.
  - Crítico: ideación activa con plan o medios, intento previo reciente, síntomas psicóticos, insight deteriorado, estresor laboral agudo (despido inminente, acoso agudo, accidente grave).
  - Ventana post-licencia o post-egreso (> 30 días sin adaptaciones, gap > 2 semanas, estresores activos) → CRÍTICA.
• Reglas condicionales «Si ocurre X → entonces Y»:
  - C-SSRS tipo 5 + medios en el trabajo → crítico; retirar/resguardar medios, derivación inmediata y protocolo de crisis.
  - Trabajador presencia suicidio en el trabajo → organismo administrador debe entregar atención psicológica temprana (Circular 3873 SUSESO).
  - CEAL-SM/SUSESO muestra alto riesgo psicosocial → empleador debe implementar medidas obligatorias (Protocolo MINSAL).
  - Intento previo → documentar método, letalidad y circunstancias (predictor más fuerte de muerte).
  - Acoso laboral → activar protocolo Ley 20.607/Ley Karin y evaluar riesgo suicida asociado.
  - Trabajador minimiza/evade → convocar informantes colaterales (supervisor, prevencionista, delegado CPHS, pares).
  - Empresa sin protocolo de post-incidente → brecha crítica; instalar como prioridad.`
    },
    {
      id: 'LAB-T20',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.4 Instrumentos y fuentes de triangulación laboral',
      pagina: '18-19',
      contenido: `• Entrevista clínico-laboral estructurada (estándar de referencia): C-SSRS adaptada al contexto laboral, módulo de suicidio del MINI y entrevista psicosocial laboral.
• Escalas de cribado y evaluación organizacional:
  - Salud mental y consumo: PHQ-9 ítem 9, AUDIT y DAST.
  - Burnout y organización: Maslach Burnout Inventory (MBI-GS), Copenhagen Burnout Inventory (CBI), JCQ (demanda-control) y ERI (desequilibrio esfuerzo-recompensa).
  - Vigilancia normativa: CEAL-SM/SUSESO (54 preguntas y 12 dimensiones + 34 preguntas de caracterización; aplicación obligatoria) e ISO 45003:2021 (orientaciones SST).
• Informantes colaterales y registros objetivos:
  - Informantes: supervisor, RRHH, prevencionista de riesgos, delegado de prevención, CPHS, compañeros (con consentimiento) y familia.
  - Registros objetivos: licencias médicas SUSESO, certificados/registros mutual e IST, partes policiales/fiscalía (acoso), liquidaciones de sueldo y contexto epidemiológico sectorial (brecha de tratamiento 38,5 %).`
    },
    {
      id: 'LAB-T21',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.5 Los 15 sesgos y errores frecuentes en la lectura laboral',
      pagina: '19',
      contenido: `Errores críticos que invalidan o debilitan el diagnóstico laboral:
1. Minimizar la ideación «pasiva» ante estresores laborales severos (atribuir «no valgo la pena» a «cansancio por el turno» sin indagar plan, medios ni intentos).
2. Confiar en «niega plan» sin verificar acceso a medios laborales (altura, maquinaria, sustancias, vehículos, fármacos en botiquín).
3. Atribuir el riesgo solo a «problemas personales» ignorando determinantes laborales independientes (acoso, burnout, precariedad, inseguridad).
4. Subestimar el riesgo en ocupaciones de alta letalidad o aislamiento (minería, construcción, salud, transporte, FF.AA., turnos 14x14).
5. Ignorar un intento previo «leve» o «antiguo» (sigue siendo el predictor más fuerte, aunque ocurriera fuera del trabajo).
6. No diferenciar burnout de depresión (alta comorbilidad, requieren intervenciones distintas).
7. No evaluar precariedad contractual como factor independiente (honorarios, subcontratación, falsos independientes).
8. No evaluar acoso laboral y violencia psicológica conforme a Ley 20.607/Ley Karin y Protocolo MINSAL.
9. Depender solo de escalas (PHQ-9, MBI) sin entrevista clínico-laboral.
10. No documentar formulación de riesgo laboral en ficha clínica y del organismo administrador.
11. No activar Plan de Seguridad Laboral ni red de apoyo ante riesgo moderado-alto.
12. No evaluar la ventana post-licencia o post-egreso como factor crítico.
13. No retirar o asegurar medios letales en el trabajo (botiquines, vehículos, maquinaria, altura, sustancias).
14. No derivar prioritariamente a COC, psiquiatría o IST ante riesgo alto o crítico.
15. No involucrar informantes laborales (supervisor, prevencionista, delegado CPHS, pares) cuando el trabajador minimiza o tiene insight deteriorado.`
    },

    // ==================== CAPÍTULO 3 ====================
    {
      id: 'LAB-T22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.1–3.2 Diagnóstico laboral y modelos teóricos psicosociales',
      pagina: '19-20',
      contenido: `• 3.1 Diagnóstico laboral del riesgo suicida: Proceso sistemático de identificación, análisis y priorización de factores organizacionales, psicosociales, contractuales y de servicios que configuran la vulnerabilidad al suicidio en un trabajador. No es un diagnóstico clínico agregado ni una encuesta de clima: lee el entorno laboral articulando datos, normativa, narrativas y recursos institucionales.
  - Frase modelo: «El diagnóstico laboral no pregunta cuántos trabajadores están mal, sino qué condiciones de trabajo hacen que una crisis tenga menos probabilidades de ser interrumpida.»
• 3.2 Modelos teóricos de factores de riesgo psicosocial:
  - Demanda-Control (Karasek): alta demanda + bajo control genera strain elevado.
  - Esfuerzo-Recompensa (Siegrist): alto esfuerzo + baja recompensa produce desequilibrio crónico.
  - Demanda-Recursos (Bakker y Demerouti): altas demandas + bajos recursos conducen al burnout.
  - Justicia organizacional (distributiva, procesal e interaccional) y cultura de seguridad psicológica (expresar vulnerabilidad sin represalias).
  - CEAL-SM/SUSESO operacionaliza 12 dimensiones en Chile.
  - Frase modelo: «La formulación de riesgo laboral no es un recuento de factores: es un juicio que pondera cuáles son proximales, cuáles son distales y cuáles pueden modificarse en las próximas 72 horas dentro y fuera del trabajo.»`
    },
    {
      id: 'LAB-T23',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.3–3.4 Precariedad contractual y acoso laboral (Ley 20.607 y Ley Karin)',
      pagina: '20-21',
      contenido: `• 3.3 Precariedad contractual como factor de riesgo independiente: Honorarios, subcontratación, falsos independientes, plazos fijos encadenados y trabajo en plataformas producen inestabilidad de ingresos, ausencia de protección social, barreras de acceso a salud, temor a represalias y exclusión de beneficios (Guía Metodológica SUSESO, junio 2025).
  - Frase modelo: «La precariedad contractual no es un detalle administrativo: es una condición de trabajo que erosiona la salud mental y dificulta la búsqueda de ayuda.»
• 3.4 Acoso laboral y violencia psicológica: La Ley 20.607 define acoso laboral como agresión u hostigamiento que causa menoscabo, maltrato o humillación o perjudica oportunidades laborales (vertical descendente, horizontal o vertical ascendente). Genera depresión, ansiedad, TEPT, ideación suicida, consumo y abandono laboral. La Ley 21.643 (Ley Karin) fortaleció la prevención de violencia y acoso en el trabajo (eliminando la exigencia de reiteración en acoso laboral), y la Circular N° 3873 exige protocolo preventivo obligatorio.
  - Frase modelo: «El acoso laboral no es un conflicto interpersonal: es un riesgo psicosocial con consecuencias clínicas y, en casos extremos, fatales.»`
    },
    {
      id: 'LAB-T24',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.5–3.6 Burnout laboral y ventana post-licencia o post-egreso',
      pagina: '21',
      contenido: `• 3.5 Burnout laboral como factor de riesgo: Síndrome resultante del estrés crónico no manejado (agotamiento emocional, despersonalización/cinismo y baja realización personal; Maslach). Predictor independiente de ideación e intentos suicidas, más allá de la depresión. Sectores críticos: salud, educación (> 75 % de establecimientos chilenos en alto riesgo CEAL-SM), servicios sociales, FF.AA./policía, call centers, minería y construcción (6,4 % en metaanálisis).
  - Frase modelo: «El burnout no es simplemente cansancio: es un síndrome que deteriora el juicio, aísla y puede convertir el trabajo en el lugar donde se pierde el sentido de vivir.»
• 3.6 Ventana post-licencia o post-egreso laboral: Período crítico tras licencia médica prolongada (> 30 días) o egreso hospitalario, especialmente con retorno sin adaptaciones, gap > 2 semanas y estresores activos. Exige plan de retorno gradual, adaptaciones de puesto/carga/horario, contacto con supervisor y prevencionista en semanas 1 y 2, y evaluación de riesgo a los 30, 60 y 90 días.
  - Frase modelo: «El retorno al trabajo después de una licencia prolongada no cierra el riesgo: lo reubica en un período de máxima vulnerabilidad que exige seguimiento estructurado.»`
    },
    {
      id: 'LAB-T25',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.7–3.8 Plan de Seguridad Laboral (Stanley & Brown) y Postvención laboral',
      pagina: '21-22',
      contenido: `• 3.7 Plan de Seguridad Laboral (Stanley & Brown): Documento escrito en palabras del trabajador (no es un contrato de no suicidio) con 6+1 pasos: 1) señales de aviso laborales; 2) afrontamiento interno en puesto; 3) contactos sociales distractores laborales (compañero, delegado CPHS); 4) apoyo familiar/amigos; 5) profesionales y líneas de crisis (*4141, IST, mutual, COC, urgencia, supervisor/delegado); 6) retiro/aseguramiento de medios en faena y domicilio; 7) razón para vivir vinculada al proyecto laboral. Firmado por trabajador, supervisor de confianza y psicólogo IST/mutual. El SPI+ con seguimiento telefónico reduce 45 % conductas suicidas a 6 meses (OR 0,56) y duplica asistencia a tratamiento (OR 2,06) (Stanley et al., 2018).
  - Frase modelo: «El Plan de Seguridad Laboral no es un contrato de no suicidio: es un documento operativo, escrito en palabras del trabajador, con contactos concretos y medios asegurados.»
• 3.8 Postvención laboral: Acciones coordinadas tras suicidio o intento en el trabajo: atención psicológica temprana obligatoria a testigos por parte del organismo administrador (Circular 3873 SUSESO), contención de contagio, comunicación responsable y evaluación de pares/supervisores, equilibrando continuidad operativa con cuidado (Estrategia Nacional 2025–2034).
  - Frase modelo: «Después de un suicidio en el trabajo, la organización tiene dos opciones: mirar para otro lado o acompañar; la primera multiplica el riesgo, la segunda lo contiene.»`
    },
    {
      id: 'LAB-T26',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.9–3.12 Brecha de tratamiento, vigilancia ocupacional, trabajador mayor y gestión',
      pagina: '22',
      contenido: `• 3.9 Brecha de tratamiento en trabajadores: Solo el 38,5 % de quienes tienen trastorno mental recibe atención en Chile (Vicente et al., 2016); en trabajadores pesan horarios incompatibles, permisos, estigma y temor a despido. La brecha es también de diseño: un servicio inaccesible en horario o distancia equivale a uno inexistente.
• 3.10 Vigilancia de la salud ocupacional: Controles periódicos (IST, mutual, empresa) con PHQ-9 ítem 9 y escalas de burnout permiten pesquisa temprana; CEAL-SM/SUSESO transforma la empresa en espacio de diagnóstico psicosocial.
• 3.11 Trabajador mayor post-licencia/egreso: Acumula comorbilidad médica, polifarmacia, duelo laboral (pérdida de rol), transición al retiro, edadismo y cargas de cuidado. El deseo de no despertar nunca se interpreta como «cansancio propio de la edad», sino como ideación suicida.
• 3.12 Modelo consolidado de gestión FRPSL: Protocolo MINSAL obligatorio + CEAL-SM/SUSESO (54 preguntas, 12 dimensiones) + Guía Metodológica SUSESO (junio 2025) + ISO 45003:2021 + Circular N° 3873 SUSESO.`
    },
    {
      id: 'LAB-T27',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: 'Cierre — Articulación diagnóstica con Clínica, Educativa y Comunitaria',
      pagina: '22-23',
      contenido: `• Síntesis intersectorial: Trastornos mentales representan 30,9 % de licencias médicas; FRPSL son determinantes independientes; ventana post-licencia es crítica. La restricción de medios, Plan de Seguridad Laboral, CEAL-SM/SUSESO, Circular 3873 y derivación a COC/IST exigen coordinación simultánea.
• Frases modelo integradoras:
  1. «El diagnóstico laboral aporta la evaluación de riesgos psicosociales y el plan de retorno; el diagnóstico clínico aporta el nivel de riesgo individual y las medidas inmediatas.»
  2. «Sin gestión de riesgos psicosociales, el lugar de trabajo es un entorno que amplifica el riesgo; sin clínica, el trabajador detectado no tiene a dónde ser derivado.»
  3. «La restricción de medios en la faena y el Plan de Seguridad Laboral son intervenciones que solo se sostienen si la empresa, el organismo administrador y el sistema de salud actúan coordinadamente.»
  4. «La postvención laboral y la continuidad de cuidados clínicos son dos mitades de la misma respuesta: ninguna funciona sin la otra.»
• Matriz de articulación (roles corregidos por ámbito):
  - Clínica (trabajador en tratamiento; COC/psiquiatría ↔ IST/mutual): Lo laboral aporta detección temprana en vigilancia de salud, adaptaciones del puesto (carga, horarios, tareas), baja/alta coordinadas y prevención psicosocial organizacional; necesita de lo clínico diagnóstico, tratamiento, informe de aptitud con restricciones/adaptaciones, certificado de licencia y plan de retorno gradual.
  - Educativa (docente/trabajador educación; estudiante futuro trabajador): Lo laboral/salud ocupacional aporta vigilancia de salud docente, calificación de enfermedad profesional (Ley 16.744), informe de aptitud, licencia médica y plan de retorno gradual; necesita de lo educacional detección temprana organizacional, adaptaciones del puesto docente (carga, cursos, horarios), formación en autocuidado y protocolo 24h MINSAL/MINEDUC.
  - Comunitaria (trabajador residente en territorio): Lo laboral aporta vigilancia de factores laborales locales (precariedad, turnos, tóxicos), apoyo a familias y empresas como actores territoriales; necesita de lo comunitario mapeo de riesgo territorial, organizaciones de base, espacios seguros, líderes gatekeepers, postvención comunitaria y presupuesto municipal.`
    }
  ],

  preguntas: [
    // ==================== APARTADO 1 (10 PREGUNTAS) ====================
    {
      id: 'LAB-Q01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '2-3',
      subtema: 'Licencias médicas por trastornos mentales en Chile (2025)',
      dificultad: 'media',
      escenario: 'Durante una auditoría de salud ocupacional, el comité paritario analiza la distribución diagnóstica de las más de siete millones de licencias médicas emitidas en Chile durante 2025.',
      pregunta: '¿Qué porcentaje de todas las licencias médicas en Chile en 2025 correspondió a trastornos mentales y del comportamiento?',
      opciones: {
        A: 'El diecisiete coma cinco por ciento del total de licencias emitidas en el país.',
        B: 'El treinta coma nueve por ciento del total de licencias emitidas en el país.',
        C: 'El catorce coma tres por ciento del total de licencias emitidas en el país.',
        D: 'El cuarenta y cinco coma dos por ciento del total de licencias emitidas en el país.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.1 y Dato 2; SUSESO): Los trastornos mentales y del comportamiento constituyeron el 30,9 % de todas las licencias médicas emitidas en Chile durante 2025, seguidas por trastornos musculoesqueléticos (17,5 %) y enfermedades respiratorias (14,3 %).'
    },
    {
      id: 'LAB-Q02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '3',
      subtema: 'Epidemiología nacional de suicidio y trabajo (2018–2023)',
      dificultad: 'media',
      escenario: 'Un equipo de investigación revisa los registros nacionales de los 11.435 suicidios ocurridos en Chile entre 2018 y 2023 según su lugar de ocurrencia y situación ocupacional.',
      pregunta: '¿Qué proporción de esos suicidios ocurrió en el lugar de trabajo y qué perfil ocupacional predominó entre los ocupados?',
      opciones: {
        A: 'Diez coma cinco por ciento en el trabajo, concentrado en gerentes de empresas financieras.',
        B: 'Cinco coma dos por ciento en el trabajo, principalmente en profesionales independientes.',
        C: 'Uno coma ocho por ciento en el trabajo, predominando ocupaciones de bajos ingresos.',
        D: 'Cero coma cuatro por ciento en el trabajo, exclusivamente en el sector público central.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (1.1, Datos 3 y 4; USS, 2025; Medwave, 2023): El 1,8 % ocurrió en el lugar de trabajo (204 casos); el 77,9 % tenía empleo y predominaban trabajos de bajos ingresos como construcción, obreros y trabajadores agrícolas.'
    },
    {
      id: 'LAB-Q03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '3-4',
      subtema: 'Metaanálisis de factores laborales asociados al suicidio',
      dificultad: 'media',
      escenario: 'El equipo revisa el metaanálisis de diez estudios sobre factores laborales asociados al suicidio para priorizar áreas de intervención preventiva en una empresa.',
      pregunta: '¿Cuáles son los dos factores laborales con mayor porcentaje de asociación en dicho metaanálisis?',
      opciones: {
        A: 'Falta de autonomía con diecinueve coma tres por ciento y burnout con dieciséis coma uno.',
        B: 'Accidentes laborales con veintidós por ciento y conflictos familia-trabajo con dieciocho.',
        C: 'Ausencia de ocio con veinticinco por ciento y aislamiento social con veinte por ciento.',
        D: 'Depresión con diecinueve coma tres por ciento y acoso moral o bullying con dieciséis coma uno.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (1.1 y Dato 6): Los factores predominantes son depresión (19,3 %) y acoso moral o bullying (16,1 %), seguidos por ausencia de ocio (12,9 %), estrés (9,6 %), sobrecarga profesional (9,6 %), accidentes laborales (9,6 %), burnout (6,4 %), aislamiento (6,4 %), conflictos familia-trabajo (6,4 %) y falta de autonomía (3,2 %).'
    },
    {
      id: 'LAB-Q04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '4-5',
      subtema: 'Obligaciones de la Circular N° 3873 de la SUSESO',
      dificultad: 'media',
      escenario: 'La Circular N° 3873 de la SUSESO (vigente desde el 1 de diciembre de 2025) incorpora al Compendio de la Ley N° 16.744 medidas de asistencia técnica frente al suicidio laboral.',
      pregunta: '¿Qué obligación específica establece esta circular para los organismos administradores (mutualidades e IST) cuando ocurre un suicidio en el trabajo?',
      opciones: {
        A: 'Entregar atención psicológica temprana a quienes presencien un suicidio en el lugar de trabajo.',
        B: 'Aplicar sanciones pecuniarias directas a los compañeros de turno que no detectaron el caso.',
        C: 'Reemplazar al Ministerio Público en la investigación judicial penal de las causas de muerte.',
        D: 'Suspender indefinidamente las operaciones del centro de trabajo durante noventa días hábiles.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.1 y Dato 7; SUSESO, 2025): La Circular N° 3873 obliga a los organismos administradores (mutualidades e IST) a difundir principios preventivos, elaborar material de apoyo y entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo.'
    },
    {
      id: 'LAB-Q05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '5',
      subtema: 'Características técnicas del CEAL-SM/SUSESO e ISO 45003',
      dificultad: 'media',
      escenario: 'Un prevencionista de riesgos prepara la medición obligatoria de factores de riesgo psicosocial en un centro de trabajo chileno bajo el Protocolo MINSAL.',
      pregunta: '¿Qué estructura tiene el cuestionario oficial CEAL-SM/SUSESO y cuál es su relación con la norma ISO 45003:2021?',
      opciones: {
        A: 'Tiene cuarenta preguntas y ocho dimensiones; ISO 45003 es una ley penal sancionatoria chilena.',
        B: 'Tiene cincuenta y cuatro preguntas y doce dimensiones; ISO 45003 da orientaciones de SST.',
        C: 'Tiene cien preguntas dicotómicas clínicas; ISO 45003 sustituyó al CEAL-SM en enero de 2023.',
        D: 'Tiene veinte preguntas de diagnóstico psiquiátrico; ISO 45003 prohíbe medir clima laboral.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.1, Datos 10 y 11): CEAL-SM/SUSESO consta de 54 preguntas y 12 dimensiones de riesgo psicosocial (obligatorio desde el 1 de enero de 2023 en reemplazo del ISTAS21); ISO 45003:2021 aporta orientaciones internacionales para gestionar la salud psicológica dentro de un sistema SST.'
    },
    {
      id: 'LAB-Q06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '6-7',
      subtema: 'Urgencias por conducta suicida en el Hospital del Trabajador (2024–2025)',
      dificultad: 'media',
      escenario: 'Se analizan los datos clínicos registrados en el Hospital del Trabajador de Santiago entre abril de 2024 y abril de 2025.',
      pregunta: '¿Qué magnitud alcanzó la conducta suicida en las consultas de urgencia y en las admisiones por salud mental primaria?',
      opciones: {
        A: 'Uno coma ocho por ciento de las urgencias y treinta coma nueve por ciento de las admisiones.',
        B: 'Quince coma cuatro por ciento de las urgencias y cuarenta y cinco por ciento de las admisiones.',
        C: 'Siete coma tres por ciento de las urgencias y noventa y uno coma tres por ciento de admisiones.',
        D: 'Veintidós coma uno por ciento de las urgencias y cincuenta por ciento de las admisiones.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (Dato 14): En el Hospital del Trabajador de Santiago (abril 2024 – abril 2025), el 7,3 % de las consultas de urgencia (577 de 7.936) involucró conducta suicida, y entre los admitidos con diagnóstico primario de salud mental, el 91,3 % se vinculó a riesgo suicida.'
    },
    {
      id: 'LAB-Q07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '10-12',
      subtema: 'Viñeta 1 (VIN-LAB-001): Gerente comercial en reestructuración empresarial',
      dificultad: 'alta',
      escenario: 'Un gerente comercial de 42 años con depresión mayor previa, consumo nocturno de alcohol (2–3 copas) e ideación pasiva enfrenta una reestructuración con 15 % de despidos, con licencia de 15 días sin derivación a COC.',
      pregunta: '¿Cómo evalúa el manual el nivel de riesgo laboral y la capacidad institucional de contención en este caso?',
      opciones: {
        A: 'Riesgo bajo y capacidad institucional plena por contar con contrato indefinido vigente.',
        B: 'Riesgo moderado y capacidad institucional óptima por existir licencia médica de quince días.',
        C: 'Riesgo residual y capacidad institucional irrelevante al tratarse de un cargo directivo.',
        D: 'Riesgo alto y capacidad institucional parcial por seguro no activado y falta de protocolo.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (1.6, VIN-LAB-001): Riesgo laboral alto por depresión recurrente, ideación pasiva persistente, estresor agudo (despido inminente), alcohol e insight parcial; la licencia sin derivación a COC es oportunidad perdida y la capacidad institucional es parcial (seguro complementario sin activar y sin protocolo de crisis).'
    },
    {
      id: 'LAB-Q08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '12-13',
      subtema: 'Viñeta 2 (VIN-LAB-002): Funcionaria pública a honorarios con acoso vertical',
      dificultad: 'alta',
      escenario: 'Una funcionaria a honorarios por cinco años sufre humillaciones públicas y amenazas de no renovación por parte de su jefa, con denuncias previas archivadas, cinco salidas en 18 meses e ideación pasiva.',
      pregunta: '¿Por qué la capacidad institucional de contención se califica como crítica en este servicio público?',
      opciones: {
        A: 'Porque el acoso lo ejerce la propia jefatura y las denuncias previas fueron archivadas.',
        B: 'Porque la funcionaria presenta insight preservado y conoce la Ley 20.607 sobre acoso.',
        C: 'Porque la licencia médica de treinta días resuelve definitivamente el clima organizacional.',
        D: 'Porque el servicio cuenta con estabilidad contractual absoluta y baja rotación de personal.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.6, VIN-LAB-002): Riesgo laboral moderado-alto; la capacidad institucional de contención es crítica porque el acoso vertical es ejercido por la jefa y las denuncias previas han sido archivadas en una «cultura del miedo» con alta rotación.'
    },
    {
      id: 'LAB-Q09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '13-14',
      subtema: 'Viñeta 3 (VIN-LAB-003): Docente con burnout crónico y licencia de 180 días',
      dificultad: 'alta',
      escenario: 'Una profesora de 52 años acumula 180 días de licencia por depresión severa tras tres años de burnout (cursos de 42 alumnos y agresiones verbales), con lista de espera de ocho semanas para COC.',
      pregunta: '¿Qué factor convierte el eventual retorno al establecimiento en un período de vulnerabilidad crítica?',
      opciones: {
        A: 'La supervisión farmacológica realizada diariamente por su hija adulta en el hogar.',
        B: 'La ventana post-licencia si retorna sin adaptaciones de puesto ni seguimiento estructurado.',
        C: 'Los veintiocho años de experiencia docente acumulados en el sistema escolar municipal.',
        D: 'El contacto telefónico ocasional que mantiene con excolegas del mismo establecimiento.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.6, VIN-LAB-003): En un contexto donde > 75 % de los centros educativos presenta alto riesgo psicosocial (CEAL-SM), la ventana post-licencia tras 180 días es crítica si el retorno ocurre sin adaptaciones de carga/jornada ni seguimiento a los 30, 60 y 90 días.'
    },
    {
      id: 'LAB-Q10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '14-16',
      subtema: 'Viñeta 4 (VIN-LAB-004): Operador de faena minera aislada (turno 14x14)',
      dificultad: 'alta',
      escenario: 'Un operador minero en turno 14x14 con intento previo sin seguimiento presenta ideación activa tipo 3 con plan condicional, acceso a cuerdas y altura en campamento, AUDIT = 16 y cultura «macho», sin protocolo de post-incidente.',
      pregunta: '¿Cuál es la formulación de riesgo y la prioridad de intervención inmediata en esta faena?',
      opciones: {
        A: 'Riesgo moderado; mantener el turno 14x14 asistiendo a charlas mensuales de seguridad.',
        B: 'Riesgo bajo; esperar la próxima visita mensual de cuatro horas del psicólogo de empresa.',
        C: 'Riesgo crítico; retirar o resguardar medios letales, derivar de inmediato e instalar protocolo.',
        D: 'Riesgo alto; aplicar únicamente un cuestionario AUDIT sin modificar acceso a zonas de altura.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (1.6, VIN-LAB-004): Riesgo laboral crítico por ideación activa con plan condicional, acceso a medios de alta letalidad, intento previo sin seguimiento y aislamiento extremo; exige retiro/resguardo inmediato de medios, derivación urgente, Plan de Seguridad e instalación de protocolo post-incidente (Circular 3873).'
    },

    // ==================== APARTADO 2 (10 PREGUNTAS) ====================
    {
      id: 'LAB-Q11',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '7',
      subtema: 'Objeto propio y Paso 1 del protocolo de diagnóstico laboral',
      dificultad: 'media',
      escenario: 'Al iniciar un diagnóstico laboral en una empresa con aumento de licencias psiquiátricas, el equipo delimita el objeto y el nivel de análisis antes de recolectar datos.',
      pregunta: '¿Cuál es el objeto propio del diagnóstico laboral y qué busca evitar el Paso 1?',
      opciones: {
        A: 'La psicopatología intrapsíquica aislada, evitando considerar turnos o condiciones contractuales.',
        B: 'La rentabilidad financiera anual, evitando revisar denuncias por acoso o clima organizacional.',
        C: 'La historia médica infantil del trabajador, evitando analizar el liderazgo de supervisores.',
        D: 'La organización del trabajo como entorno de riesgo/protección, evitando confundirlo con clínica.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (1.3, Paso 1): El objeto propio es la organización del trabajo como entorno de riesgo y de protección; delimitar el nivel (centro, área, turno, grupo o caso) evita confundirlo con una evaluación clínica individual o un diagnóstico comunitario.'
    },
    {
      id: 'LAB-Q12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '7-8',
      subtema: 'Regla operativa del tamizaje laboral (Paso 5)',
      dificultad: 'media',
      escenario: 'Una gerencia propone aplicar masivamente el PHQ-9 ítem 9 a todos los operarios, sin haber definido previamente quién recibirá los casos positivos ni en qué plazo.',
      pregunta: '¿Qué dicta la regla operativa del Paso 5 respecto a un tamizaje sin ruta de derivación definida?',
      opciones: {
        A: 'Constituye una intervención fallida porque exige responsable, plazo y destino claro.',
        B: 'Constituye una medida preventiva suficiente siempre que los resultados sean anónimos.',
        C: 'Cumple íntegramente con la Circular 3873 sin requerir coordinación con mutual o COC.',
        D: 'Permite descartar factores de riesgo psicosocial sin aplicar el CEAL-SM/SUSESO.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.3, Paso 5): «Un tamizaje sin ruta de derivación definida es una intervención fallida. El tamizaje debe ir acompañado de un responsable, un plazo y un destino claro (COC, IST, mutual, urgencia).»'
    },
    {
      id: 'LAB-Q13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '8',
      subtema: 'Formulación del nivel de riesgo laboral (Paso 6)',
      dificultad: 'alta',
      escenario: 'Dos trabajadores presentan exactamente la misma ideación suicida pasiva: uno trabaja en una empresa con protocolo de crisis, supervisor capacitado y acceso a COC; el otro, en una faena aislada con estigma y sin protocolo.',
      pregunta: '¿Por qué el nivel de riesgo laboral difiere entre ambos trabajadores según el Paso 6?',
      opciones: {
        A: 'Porque el trabajador de la faena aislada tiene necesariamente un trastorno psicótico previo.',
        B: 'Porque el riesgo laboral se formula ponderando la capacidad de la organización para contener.',
        C: 'Porque el puntaje individual del PHQ-9 pierde validez clínica en empresas con protocolos.',
        D: 'Porque la ideación pasiva nunca requiere intervención cuando existe apoyo del supervisor.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.3, Paso 6): El nivel de riesgo laboral no se formula solo por el trabajador, sino por la capacidad de la organización para contenerlo (protocolo de crisis, apoyo del supervisor, acceso a COC y cultura preventiva).'
    },
    {
      id: 'LAB-Q14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '17-18',
      subtema: 'Lista de chequeo mínima de ocho áreas en evaluación laboral',
      dificultad: 'media',
      escenario: 'Un psicólogo laboral concluye la evaluación de un trabajador con malestar emocional, pero deja sin documentar su patrón de consumo de sustancias y su red de apoyo en el trabajo.',
      pregunta: '¿Qué establece la regla operativa de la lista de chequeo mínima de ocho áreas?',
      opciones: {
        A: 'El informe es válido si el trabajador firmó conformidad con su horario habitual.',
        B: 'Las áreas omitidas solo se investigan si el comité paritario lo solicita por escrito.',
        C: 'El diagnóstico es incompleto y no debe cerrarse sin una fuente que complete el área.',
        D: 'Basta con registrar el tipo de contrato para dar por cerrado el diagnóstico laboral.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.2): Si alguna de las ocho áreas no está documentada, el diagnóstico laboral es incompleto y no debe cerrarse el contacto sin una fuente que la complete (registros SUSESO, informante colateral, receta u organismo administrador).'
    },
    {
      id: 'LAB-Q15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '18',
      subtema: 'Criterios diferenciales de riesgo laboral: alto vs. crítico',
      dificultad: 'alta',
      escenario: 'En un centro de trabajo se evalúan dos casos: el caso X presenta ideación activa sin plan concreto, burnout severo y consumo de riesgo; el caso Y retorna tras 45 días de licencia sin adaptaciones y con gap de seguimiento de tres semanas.',
      pregunta: '¿Cómo clasifica la guía metodológica ambos escenarios en la jerarquía de riesgo laboral?',
      opciones: {
        A: 'Caso X en riesgo bajo y Caso Y en riesgo moderado por haber finalizado su licencia.',
        B: 'Caso X en riesgo moderado y Caso Y en riesgo bajo al contar con alta médica formal.',
        C: 'Ambos casos en riesgo residual sin necesidad de activar Plan de Seguridad Laboral.',
        D: 'Caso X en riesgo alto y Caso Y en ventana post-licencia clasificada como crítica.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.3): Ideación activa sin plan concreto + factores severos (burnout severo, consumo de riesgo) corresponde a riesgo alto; el retorno tras licencia > 30 días sin adaptaciones y con gap > 2 semanas configura una ventana post-licencia crítica.'
    },
    {
      id: 'LAB-Q16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '18',
      subtema: 'Reglas «si ocurre X, entonces Y» ante minimización del trabajador',
      dificultad: 'media',
      escenario: 'Tras un incidente de angustia severa en turno, un operador minimiza lo ocurrido afirmando que «no fue nada», mientras sus compañeros reportan aislamiento y regalo de herramientas personales.',
      pregunta: '¿Qué prescribe la regla operacional «si ocurre X, entonces Y» frente a esta minimización?',
      opciones: {
        A: 'Convocar informantes colaterales laborales porque el riesgo real puede estar subestimado.',
        B: 'Aceptar literalmente el autorreporte verbal y cerrar el caso para proteger la privacidad.',
        C: 'Aplicar una sanción disciplinaria por ocultar información al prevencionista de riesgos.',
        D: 'Postergar toda evaluación hasta la aplicación anual del cuestionario CEAL-SM/SUSESO.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.3): «Si el trabajador minimiza o evade el episodio reciente, entonces el riesgo real puede estar subestimado y deben convocarse informantes colaterales (supervisor, prevencionista, delegado de prevención, compañeros).»'
    },
    {
      id: 'LAB-Q17',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '18-19',
      subtema: 'Instrumentos de cribado y evaluación organizacional',
      dificultad: 'media',
      escenario: 'Un equipo de salud ocupacional requiere evaluar desgaste profesional (burnout) y desbalance entre exigencias laborales y control del trabajador.',
      pregunta: '¿Qué instrumentos específicos señala el apartado 2.4 para medir burnout y modelos psicosociales?',
      opciones: {
        A: 'WAIS-IV para desgaste profesional y Test de Rorschach para desequilibrio esfuerzo-recompensa.',
        B: 'MBI-GS o CBI para burnout, y JCQ (demanda-control) o ERI (esfuerzo-recompensa).',
        C: 'AUDIT para burnout emocional y DAST para evaluar claridad de rol organizacional.',
        D: 'MINI-KID para burnout adulto y ENCLICE para medir dimensiones psicosociales en faenas.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.4): Las escalas incluyen Maslach Burnout Inventory (MBI-GS), Copenhagen Burnout Inventory (CBI), JCQ (Job Content Questionnaire de demanda-control) y ERI (Effort-Reward Imbalance).'
    },
    {
      id: 'LAB-Q18',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '19',
      subtema: 'Sesgo de atribución exclusiva a problemas personales',
      dificultad: 'media',
      escenario: 'Ante un intento de suicidio ocurrido tras meses de hostigamiento y sobrecarga, la gerencia afirma que «el trabajo no tuvo nada que ver porque tenía problemas familiares».',
      pregunta: '¿Por qué la guía metodológica incluye esta postura entre los quince sesgos y errores frecuentes?',
      opciones: {
        A: 'Porque los problemas familiares nunca inciden en la vulnerabilidad suicida de un trabajador.',
        B: 'Porque la ley chilena prohíbe investigar antecedentes personales en salud ocupacional.',
        C: 'Porque acoso, burnout, precariedad e inseguridad contractual son determinantes independientes.',
        D: 'Porque el empleo formal elimina automáticamente cualquier factor de riesgo extralaboral.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.5, error 3): Atribuir el riesgo solo a «problemas personales» ignora que acoso, burnout, precariedad e inseguridad contractual son determinantes laborales independientes del riesgo suicida.'
    },
    {
      id: 'LAB-Q19',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '19',
      subtema: 'Sesgos sobre medios laborales e intentos previos «antiguos»',
      dificultad: 'alta',
      escenario: 'Un prevencionista descarta riesgo en un operador de altura porque «niega tener un plan» y porque su único intento de suicidio ocurrió hace seis años fuera de la empresa.',
      pregunta: '¿Qué dos errores diagnósticos graves comete el prevencionista según el apartado 2.5?',
      opciones: {
        A: 'Sobreestimar el riesgo ocupacional y activar innecesariamente al comité paritario.',
        B: 'Diferenciar burnout de depresión y triangular información con el supervisor directo.',
        C: 'Documentar la formulación en ficha mutual y derivar prioritariamente a psiquiatría.',
        D: 'Confiar en «niega plan» sin verificar acceso a medios e ignorar un intento previo antiguo.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.5, errores 2 y 5): Confiar en «niega plan» sin verificar acceso real a medios en el trabajo (altura, maquinaria, sustancias, vehículos, botiquín) e ignorar un intento previo «leve» o «antiguo» (que sigue siendo el predictor más fuerte, aun fuera del trabajo).'
    },
    {
      id: 'LAB-Q20',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '19',
      subtema: 'Sesgo de no diferenciar burnout de depresión',
      dificultad: 'media',
      escenario: 'En una evaluación ocupacional se tiende a tratar indistintamente el síndrome de burnout y el episodio depresivo mayor como si fueran la misma entidad clínica.',
      pregunta: '¿Por qué el manual advierte contra el error de no diferenciar burnout de depresión?',
      opciones: {
        A: 'Porque presentan alta comorbilidad pero requieren intervenciones organizacionales y clínicas distintas.',
        B: 'Porque el burnout nunca se asocia con ideación suicida ni requiere evaluar riesgo con C-SSRS.',
        C: 'Porque la depresión solo se trata con cambios de turno sin necesidad de atención clínica.',
        D: 'Porque ambos diagnósticos son mutuamente excluyentes según los criterios psiquiátricos.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.5, error 6): No diferenciar burnout de depresión es un error frecuente, pues aunque su comorbilidad es alta, requieren intervenciones distintas (rediseño de condiciones de trabajo/carga junto con abordaje clínico).'
    },

    // ==================== APARTADO 3 (10 PREGUNTAS) ====================
    {
      id: 'LAB-Q21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '19-20',
      subtema: 'Naturaleza del diagnóstico laboral y modelos psicosociales',
      dificultad: 'media',
      escenario: 'Un psicólogo organizacional explica al directorio la diferencia entre una encuesta de clima laboral tradicional y un diagnóstico laboral del riesgo suicida.',
      pregunta: '¿Cuál es la pregunta central que orienta el diagnóstico laboral del riesgo suicida según el apartado 3.1?',
      opciones: {
        A: 'Cuántos trabajadores tienen antecedentes genéticos psiquiátricos previos a su contratación.',
        B: 'Qué condiciones de trabajo hacen que una crisis tenga menos probabilidades de ser interrumpida.',
        C: 'Qué porcentaje de la dotación está satisfecha con los beneficios recreativos anuales.',
        D: 'Cómo reducir el costo financiero de las licencias médicas mediante controles administrativos.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.1): «El diagnóstico laboral no pregunta cuántos trabajadores están mal, sino qué condiciones de trabajo hacen que una crisis tenga menos probabilidades de ser interrumpida.»'
    },
    {
      id: 'LAB-Q22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '20',
      subtema: 'Modelos teóricos: Karasek, Siegrist y Bakker-Demerouti',
      dificultad: 'media',
      escenario: 'Se analizan tres unidades laborales: una con altas metas y nula autonomía, otra con gran sacrificio sin reconocimiento ni estabilidad, y otra con sobrecarga crónica sin apoyo.',
      pregunta: '¿Qué tríada de modelos teóricos explica respectivamente cada una de estas configuraciones?',
      opciones: {
        A: 'Justicia distributiva, teoría interpersonal de Joiner y norma ISO 45003:2021.',
        B: 'Anomia de Durkheim, Protocolo 24h MINSAL y cuestionario AUDIT de consumo.',
        C: 'Demanda-Control (Karasek), Esfuerzo-Recompensa (Siegrist) y Demanda-Recursos (Bakker-Demerouti).',
        D: 'Ley Karin, escala C-SSRS de seis niveles y Plan de Seguridad de Stanley y Brown.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.2): Demanda-Control (Karasek: alta demanda + bajo control = strain), Esfuerzo-Recompensa (Siegrist: alto esfuerzo + baja recompensa = desequilibrio) y Demanda-Recursos (Bakker y Demerouti: altas demandas + bajos recursos = burnout).'
    },
    {
      id: 'LAB-Q23',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '20-21',
      subtema: 'Precariedad contractual como determinante independiente',
      dificultad: 'media',
      escenario: 'Un grupo de trabajadores a honorarios y subcontratados teme consultar en salud mental o denunciar maltrato por miedo a no ser renovados.',
      pregunta: '¿Cómo conceptualiza el manual la precariedad contractual (Guía Metodológica SUSESO 2025)?',
      opciones: {
        A: 'Como una modalidad contractual neutra que mejora la autonomía individual del trabajador.',
        B: 'Como un factor relevante únicamente cuando existe un accidente físico con maquinaria.',
        C: 'Como una variable externa al ámbito ocupacional que no corresponde registrar en ficha.',
        D: 'Como una condición de trabajo que erosiona la salud mental y dificulta buscar ayuda.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.3): «La precariedad contractual no es un detalle administrativo: es una condición de trabajo que erosiona la salud mental y dificulta la búsqueda de ayuda» (inestabilidad, falta de protección social, barreras de acceso y miedo a represalias).'
    },
    {
      id: 'LAB-Q24',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '20-21',
      subtema: 'Acoso laboral, direcciones y marco legal (Ley 20.607 y Ley Karin)',
      dificultad: 'media',
      escenario: 'En una unidad administrativa se detectan hostigamientos reiterados entre compañeros de igual jerarquía y de una jefatura hacia subalternos.',
      pregunta: '¿Qué direcciones puede adoptar el acoso laboral y cómo lo encuadran la Ley 20.607 y la Ley Karin?',
      opciones: {
        A: 'Vertical descendente, horizontal o vertical ascendente; es un riesgo psicosocial con efecto fatal.',
        B: 'Exclusivamente de jefatura hacia subalternos; se aborda mediante mediación informal privada.',
        C: 'Solo entre pares del mismo departamento; no requiere protocolo preventivo en el reglamento.',
        D: 'Únicamente agresiones físicas fuera de horario; queda fuera de la Circular 3873 SUSESO.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.4): El acoso puede ser vertical descendente, horizontal o vertical ascendente; la Ley 20.607 y la Ley 21.643 (Ley Karin) lo reconocen como violencia/riesgo psicosocial con graves consecuencias clínicas y potencialmente fatales.'
    },
    {
      id: 'LAB-Q25',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '21',
      subtema: 'Burnout laboral como predictor independiente',
      dificultad: 'media',
      escenario: 'Un médico de urgencias y una profesora de liceo presentan agotamiento emocional extremo, cinismo y sensación de ineficacia profesional.',
      pregunta: '¿Qué relación establece el apartado 3.5 entre el síndrome de burnout y el riesgo suicida?',
      opciones: {
        A: 'Es un cansancio pasajero que desaparece tras un fin de semana sin necesidad de evaluación.',
        B: 'Es un predictor independiente de ideación e intentos suicidas, más allá de la depresión.',
        C: 'Solo aumenta el riesgo suicida cuando el trabajador pertenece al sector financiero privado.',
        D: 'Actúa como factor protector frente a la ideación porque reduce la implicación emocional.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.5): El burnout (agotamiento emocional, despersonalización/cinismo y baja realización personal; Maslach) es un predictor independiente de ideación e intentos suicidas, más allá de la depresión.'
    },
    {
      id: 'LAB-Q26',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '21',
      subtema: 'Manejo estructurado de la ventana post-licencia prolongada',
      dificultad: 'alta',
      escenario: 'Una trabajadora se reincorpora a su puesto después de 60 días de licencia médica por episodio depresivo grave.',
      pregunta: '¿Qué componentes exige el seguimiento estructurado durante la ventana post-licencia (> 30 días)?',
      opciones: {
        A: 'Reintegro inmediato a jornada completa y evaluación única al cumplir doce meses de retorno.',
        B: 'Eliminación de todo contacto con el supervisor para evitar presiones durante el primer trimestre.',
        C: 'Retorno gradual, adaptaciones de puesto/carga, contacto semanas 1–2 y evaluación 30, 60 y 90 días.',
        D: 'Aplicación exclusiva de una encuesta anónima de satisfacción laboral sin seguimiento clínico.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.6): Requiere plan de retorno gradual, adaptaciones de puesto, carga y horario, contacto con el supervisor y el prevencionista en la primera y segunda semana, y evaluación de riesgo a los 30, 60 y 90 días.'
    },
    {
      id: 'LAB-Q27',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '21-22',
      subtema: 'Plan de Seguridad Laboral (Stanley & Brown) y evidencia SPI+',
      dificultad: 'alta',
      escenario: 'Un psicólogo del IST elabora junto a un trabajador y un supervisor de confianza un Plan de Seguridad Laboral adaptado de Stanley & Brown.',
      pregunta: '¿Qué caracteriza este instrumento y qué eficacia demuestra la evidencia científica (SPI+)?',
      opciones: {
        A: 'Es un compromiso disciplinario de no suicidio que reduce en diez por ciento el ausentismo.',
        B: 'Es un formulario médico confidencial sin firma del trabajador que sustituye la psicoterapia.',
        C: 'Es un protocolo de postvención aplicado exclusivamente después de un fallecimiento en faena.',
        D: 'Es un plan operativo con contactos y medios asegurados que reduce 45 % conductas suicidas.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.7; Stanley et al., 2018): No es un contrato de no suicidio, sino un documento operativo escrito en palabras del trabajador con 6+1 componentes; el SPI+ con seguimiento telefónico reduce 45 % las conductas suicidas a 6 meses (OR 0,56) y duplica asistencia a tratamiento (OR 2,06).'
    },
    {
      id: 'LAB-Q28',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '22',
      subtema: 'Postvención laboral y equilibrio operativo (Estrategia Nacional 2025–2034)',
      dificultad: 'media',
      escenario: 'Tras el suicidio de un trabajador en una planta industrial, la jefatura duda entre silenciar el hecho para mantener la producción o activar postvención.',
      pregunta: '¿Qué advierte el manual respecto a la respuesta organizacional en la postvención laboral?',
      opciones: {
        A: 'Mirar para otro lado multiplica el riesgo de contagio; acompañar con atención temprana lo contiene.',
        B: 'Silenciar el suceso evita la imitación y permite mantener la continuidad operativa sin apoyo.',
        C: 'La postvención corresponde únicamente a la familia en su domicilio fuera de la jornada laboral.',
        D: 'La Circular 3873 prohíbe ofrecer apoyo psicológico grupal o individual a los compañeros.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.8): «Después de un suicidio en el trabajo, la organización tiene dos opciones: mirar para otro lado o acompañar; la primera multiplica el riesgo, la segunda lo contiene», exigiendo atención psicológica temprana obligatoria (Circular 3873) y comunicación responsable.'
    },
    {
      id: 'LAB-Q29',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '22',
      subtema: 'Brecha de tratamiento (38,5 %) y trabajador mayor post-licencia',
      dificultad: 'media',
      escenario: 'Un trabajador de 64 años en transición al retiro con polifarmacia expresa deseos de no despertar, mientras el centro de salud local solo atiende en horario incompatible con su turno.',
      pregunta: '¿Cómo deben abordarse simultáneamente la brecha de tratamiento y el deseo de no despertar en este trabajador?',
      opciones: {
        A: 'Interpretar el deseo como cansancio propio de la edad y entregar una interconsulta sin horario.',
        B: 'Asegurar derivación efectiva compatible y evaluar el deseo como ideación en duelo de rol.',
        C: 'Suspender todo seguimiento ocupacional hasta que el trabajador concrete su jubilación legal.',
        D: 'Atribuir los síntomas exclusivamente a polifarmacia sin explorar aislamiento ni transición vital.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.9 y 3.11): Solo 38,5 % recibe atención (Vicente et al., 2016) y un servicio inaccesible en horario equivale a uno inexistente; además, en el trabajador mayor el deseo de no despertar nunca se interpreta como «cansancio propio de la edad», sino como ideación suicida en contexto de pérdida de rol, dolor y aislamiento.'
    },
    {
      id: 'LAB-Q30',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '22-23',
      subtema: 'Articulación intersectorial entre Área Laboral, Clínica y Comunitaria',
      dificultad: 'alta',
      escenario: 'Se coordina la continuidad de cuidados de un trabajador en tratamiento psiquiátrico en COC que reside en una comuna vulnerable y requiere reincorporación laboral protegida.',
      pregunta: 'En la matriz de articulación, ¿qué aporta lo laboral y qué necesita de los ámbitos clínico y comunitario?',
      opciones: {
        A: 'Lo laboral emite recetas médicas; necesita del clínico aplicación del CEAL-SM en la empresa.',
        B: 'Lo laboral financia el presupuesto municipal; necesita del comunitario emisión de licencias.',
        C: 'Lo laboral aporta adaptaciones y retorno; necesita aptitud clínica y mapeo/gatekeepers locales.',
        D: 'Lo laboral realiza psicoterapia intensiva; necesita del clínico diseño de turnos productivos.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (Cierre — Articulación intersectorial): Lo laboral aporta detección temprana en vigilancia de salud, adaptaciones del puesto (carga, horarios, tareas), baja/alta coordinadas y vigilancia territorial; necesita del clínico diagnóstico, tratamiento, informe de aptitud con restricciones, licencia y plan de retorno gradual; y del comunitario mapeo territorial, organizaciones de base, espacios seguros, gatekeepers, postvención comunitaria y presupuesto municipal.'
    }
  ],

  verificacion: [
    { pagina: '2', tarjetas: ['LAB-T01'] },
    { pagina: '2-3', tarjetas: ['LAB-T02'] },
    { pagina: '3', tarjetas: ['LAB-T03'] },
    { pagina: '3-4', tarjetas: ['LAB-T04'] },
    { pagina: '4-5', tarjetas: ['LAB-T05'] },
    { pagina: '5', tarjetas: ['LAB-T06'] },
    { pagina: '5-6', tarjetas: ['LAB-T07'] },
    { pagina: '6-7', tarjetas: ['LAB-T08'] },
    { pagina: '7-8', tarjetas: ['LAB-T09'] },
    { pagina: '8-9', tarjetas: ['LAB-T10'] },
    { pagina: '9-10', tarjetas: ['LAB-T11'] },
    { pagina: '10', tarjetas: ['LAB-T12'] },
    { pagina: '10-12', tarjetas: ['LAB-T13'] },
    { pagina: '12-13', tarjetas: ['LAB-T14'] },
    { pagina: '13-14', tarjetas: ['LAB-T15'] },
    { pagina: '14-16', tarjetas: ['LAB-T16'] },
    { pagina: '16-17', tarjetas: ['LAB-T17'] },
    { pagina: '17-18', tarjetas: ['LAB-T18'] },
    { pagina: '18', tarjetas: ['LAB-T19'] },
    { pagina: '18-19', tarjetas: ['LAB-T20'] },
    { pagina: '19', tarjetas: ['LAB-T21'] },
    { pagina: '19-20', tarjetas: ['LAB-T22'] },
    { pagina: '20-21', tarjetas: ['LAB-T23'] },
    { pagina: '21', tarjetas: ['LAB-T24'] },
    { pagina: '21-22', tarjetas: ['LAB-T25'] },
    { pagina: '22', tarjetas: ['LAB-T26'] },
    { pagina: '22-23', tarjetas: ['LAB-T27'] }
  ]
};
