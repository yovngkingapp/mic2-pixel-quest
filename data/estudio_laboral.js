// data/estudio_laboral.js
// Material de estudio guiado — Área Laboral (MIC-II)
// Fuente: ME_MIC-2_Laboral.pdf / Laboral.md
// Estructura compatible con app.js → loadStudyArea('laboral')

export const estudioLaboral = {
  titulo: 'Material de Estudio — Diagnóstico de Riesgo Suicida en el Ámbito Laboral',
  area: 'laboral',
  fuente: 'ME_MIC-2_Laboral.pdf',
  tarjetas: [
    {
      id: 'LAB-T01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: 'Portada y temática general',
      pagina: '1',
      contenido: `UNIVERSIDAD DE TALCA — Facultad de Psicología | Escuela de Psicología
Módulo de Integración de Competencias II (MIC II) — Cohorte 2027
Material de estudio: DIAGNÓSTICO — ÁREA LABORAL
Temática general: «¿Qué nos dice el suicidio sobre cómo vivimos?»
Enfoque: Diagnóstico psicosocial y organizacional del riesgo suicida en el trabajo.
Contenido: base epidemiológica laboral, datos clave y protocolo de diagnóstico laboral en nueve pasos; cuatro viñetas laborales; guía metodológica laboral; marco conceptual en 15 ejes, Circular 3873, CEAL-SM/SUSESO y articulación entre áreas.
Uso exclusivamente académico.`
    },
    {
      id: 'LAB-T02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Magnitud mundial, Américas y Chile',
      pagina: '2',
      contenido: `• Más de 720.000 personas mueren por suicidio cada año; tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
• Fenómeno multicausal: dimensiones biológicas, psicológicas, sociales y culturales.
• Durkheim (1897): debilitamiento de los lazos de integración y regulación social.
• Joiner (2005): pertenencia frustrada y percepción de ser una carga para otros.
• Américas: única región OMS con incremento sostenido desde el año 2000, superando las 100.000 muertes anuales (OPS, 2025).
• En Chile, la tasa de suicidio se mantiene entre las más altas de la OCDE; afecta significativamente a hombres adultos y personas mayores (OECD, 2025).`
    },
    {
      id: 'LAB-T03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Licencias médicas y condiciones de trabajo',
      pagina: '2-3',
      contenido: `• En 2025, los trastornos mentales y del comportamiento constituyeron el 30,9 % de todas las licencias médicas emitidas en Chile, seguidas por trastornos musculoesqueléticos (17,5 %) y enfermedades respiratorias (14,3 %).
• El sistema registró 7.016.470 licencias en 2025, una disminución de más de un millón respecto de 2024, caída transversal en Isapres, Fonasa, sector privado y sector público.
• La participación de los trastornos mentales se explica principalmente por el elevado número de personas trabajadoras que utilizan al menos una licencia asociada a este diagnóstico, más que por un uso concentrado en un grupo reducido de casos.
• La sobrecarga laboral, la inseguridad contractual y la insuficiencia de apoyo organizacional pueden contribuir al deterioro del bienestar psicológico e incrementar la vulnerabilidad frente a la conducta suicida (Amiri & Khan, 2026).`
    },
    {
      id: 'LAB-T04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Suicidios y trabajo en Chile (2018–2023)',
      pagina: '3',
      contenido: `• De los 11.435 suicidios registrados a nivel nacional entre 2018 y 2023, el 1,8 % ocurrió en el lugar de trabajo, equivalentes a 204 casos, sin que exista evidencia judicial que permita afirmar que estos se originaron por factores de acoso laboral (Universidad San Sebastián, 2025).
• Un 22,1 % de quienes se suicidaron se encontraba desempleado —cesante o jubilado— y un 77,9 % tenía empleo; entre los ocupados, la mayoría correspondía a trabajos de ingresos bajos, como trabajadores de la construcción, obreros y trabajadores agrícolas (Medwave, 2023).
• En docentes, los datos del CEAL-SM/SUSESO revelan que más del 75 % de los centros educativos presenta alto riesgo psicosocial (Diario Constitucional, 2025).
• En minería, la depresión es frecuente y puede ser provocada por el distanciamiento de las familias y las separaciones conyugales, lo que en casos extremos puede ocasionar accidentes laborales o suicidio (Scielo, 2024).`
    },
    {
      id: 'LAB-T05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Metaanálisis de factores laborales asociados al suicidio',
      pagina: '3-4',
      contenido: `Un metaanálisis con diez estudios identificó los factores laborales predominantes relacionados con el suicidio:
• Depresión (19,3 %).
• Acoso moral o bullying (16,1 %).
• Ausencia de ocio (12,9 %).
• Estrés (9,6 %).
• Sobrecarga profesional (9,6 %).
• Accidentes laborales (9,6 %).
• Síndrome de burnout (6,4 %).
• Aislamiento social (6,4 %).
• Conflictos entre familia y trabajo (6,4 %).
• Falta de autonomía en el trabajo (3,2 %).`
    },
    {
      id: 'LAB-T06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Profesiones y ocupaciones de riesgo',
      pagina: '4',
      contenido: `• Las profesiones vinculadas a policías, fuerzas armadas y de orden presentan mayores tasas de suicidio debido a la presión laboral, el acceso a armamento y la exposición frecuente a la muerte.
• Los profesionales de la salud, especialmente médicos y personal de enfermería, presentan un alto riesgo ocupacional (OMS).
• Se ha identificado mayor riesgo en operarios, limpiadores, operadores de máquinas y trabajadores agrícolas, asociado al aislamiento social y la falta de apoyo.`
    },
    {
      id: 'LAB-T07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Marco normativo: Circular 3873, ejes OMS y Estrategia Nacional',
      pagina: '4-5',
      contenido: `• La Circular N° 3873 de la SUSESO, publicada el 6 de agosto de 2025 y vigente desde el 1 de diciembre de 2025, incorpora al Compendio de Normas del Seguro Social de la Ley N° 16.744 un nuevo número 19 sobre asistencia técnica para disminuir el riesgo de suicidio en el lugar de trabajo.
• Establece que las entidades empleadoras deben gestionar los riesgos psicosociales y aplicar un protocolo contra la violencia y el acoso, y que los organismos administradores —mutualidades e IST— deben difundir estos principios, elaborar material de apoyo y entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo.
• Se alinea con la Estrategia Nacional para la Prevención del Suicidio 2025–2034 del MINSAL y con los cuatro ejes de la OMS para la prevención del suicidio en el trabajo: cambio organizacional centrado en la prevención y reducción del estrés laboral; desestigmatización de los problemas de salud mental; reconocimiento y detección temprana; e intervención y tratamiento apropiados.
• La Estrategia Nacional reconoce que, cuando un suicidio ocurre en entornos laborales, sanitarios o educativos, las organizaciones enfrentan el reto de equilibrar la continuidad operativa con el apoyo a las personas afectadas.`
    },
    {
      id: 'LAB-T08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.1 Protocolo MINSAL, CEAL-SM/SUSESO e ISO 45003',
      pagina: '5',
      contenido: `• En Chile es obligatoria la medición y la intervención para eliminar o reducir los factores de riesgo psicosocial, incluyendo la violencia y el acoso, conforme al Protocolo de Vigilancia de Riesgos Psicosociales del MINSAL (2013, actualizado en 2017 y 2023).
• El instrumento oficial es el CEAL-SM/SUSESO (Cuestionario de Evaluación del Ambiente Laboral – Salud Mental), validado con 54 preguntas y 12 dimensiones de riesgo psicosocial, que reemplazó al SUSESO/ISTAS21 a contar del 1 de enero de 2023.
• La Guía Metodológica del Sistema de Gestión de Riesgos Psicosociales Laborales (SUSESO, junio 2025, segunda versión) operacionaliza esta obligación mediante un marco de gobernanza y requisitos técnicos para la implementación gradual del sistema.
• En el plano internacional, la ISO 45003:2021 constituye el primer estándar dedicado a la gestión de la salud psicológica y la seguridad en el trabajo dentro de un sistema de gestión de seguridad y salud ocupacional, con orientaciones —no requisitos— para la evaluación de riesgos psicológicos.`
    },
    {
      id: 'LAB-T09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.2 Datos clave 1–5',
      pagina: '5-6',
      contenido: `Dato 1. A nivel mundial, más de 720.000 personas mueren por suicidio cada año; tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
Dato 2. En Chile, los trastornos mentales y del comportamiento representaron el 30,9 % de todas las licencias médicas emitidas en 2025 (SUSESO).
Dato 3. De los 11.435 suicidios registrados en Chile entre 2018 y 2023, el 1,8 % ocurrió en el lugar de trabajo (204 casos) (Universidad San Sebastián, 2025).
Dato 4. Un 22,1 % de quienes se suicidaron estaba desempleado y un 77,9 % tenía empleo; entre los ocupados predominaban trabajos de ingresos bajos: construcción, obreros y agricultura (Medwave, 2023).
Dato 5. Más del 75 % de los centros educativos chilenos presenta alto riesgo psicosocial según datos del CEAL-SM/SUSESO (Diario Constitucional, 2025).`
    },
    {
      id: 'LAB-T10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.2 Datos clave 6–10',
      pagina: '6',
      contenido: `Dato 6. Los factores laborales predominantes asociados al suicidio son: depresión (19,3 %), acoso moral o bullying (16,1 %), ausencia de ocio (12,9 %), estrés (9,6 %), sobrecarga profesional (9,6 %), burnout (6,4 %), aislamiento social (6,4 %) y falta de autonomía (3,2 %).
Dato 7. La Circular N° 3873 de la SUSESO (vigente desde el 1 de diciembre de 2025) obliga a las entidades empleadoras a gestionar los riesgos psicosociales y aplicar un protocolo contra la violencia y el acoso, y a los organismos administradores a entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo.
Dato 8. Los cuatro ejes de la OMS para la prevención del suicidio en el trabajo son: cambio organizacional centrado en la prevención del estrés laboral, desestigmatización, detección temprana e intervención y tratamiento apropiados.
Dato 9. En Chile es obligatoria la medición y la intervención de los factores de riesgo psicosocial, conforme al Protocolo de Vigilancia de Riesgos Psicosociales del MINSAL (2013, actualizado en 2017 y 2023).
Dato 10. El instrumento oficial de medición es el CEAL-SM/SUSESO, un cuestionario validado con 54 preguntas y 12 dimensiones de riesgo psicosocial, obligatorio desde el 1 de enero de 2023.`
    },
    {
      id: 'LAB-T11',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.2 Datos clave 11–15',
      pagina: '6-7',
      contenido: `Dato 11. La ISO 45003:2021 es el primer estándar internacional dedicado a la gestión de la salud psicológica y la seguridad en el trabajo dentro de un sistema de gestión de seguridad y salud ocupacional.
Dato 12. La Ley 20.607 define el acoso laboral como toda conducta de agresión u hostigamiento reiterados, ejercida por el empleador o por uno o más trabajadores, que cause menoscabo, maltrato o humillación.
Dato 13. La Ley 21.643 (Ley Karin) avanzó en la prevención del acoso laboral y la violencia en el trabajo, incorporando el suicidio como un posible efecto de ambientes laborales tóxicos.
Dato 14. En el Hospital del Trabajador de Santiago, entre abril de 2024 y abril de 2025, el 7,3 % de las consultas de urgencia (577 de 7.936) involucraron conducta suicida, y entre los pacientes admitidos con diagnóstico de salud mental primario, el 91,3 % se vinculó a riesgo suicida.
Dato 15. La línea *4141 de prevención del suicidio está disponible las 24 horas, los 7 días de la semana, y debe estar coordinada con SAMU, Carabineros y Bomberos para favorecer la continuidad de cuidados (MINSAL).`
    },
    {
      id: 'LAB-T12',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.3 Protocolo de diagnóstico laboral — Pasos 1 a 3',
      pagina: '7',
      contenido: `El diagnóstico laboral tiene un objeto propio: la organización del trabajo como entorno de riesgo y de protección. No se trata de diagnosticar a un trabajador en abstracto, sino de leer cómo las condiciones de empleo, la organización del trabajo, el clima laboral, el liderazgo y la cultura preventiva configuran condiciones que amplifican o reducen el riesgo.
Paso 1. Delimitar el objeto y el nivel de análisis: centro de trabajo, área o departamento, turno, grupo ocupacional específico o caso individual en contexto laboral. ¿Qué evento motivó la revisión: un intento, un suicidio, un aumento de licencias por salud mental, una solicitud del comité paritario, la implementación anual del CEAL-SM/SUSESO?
Paso 2. Revisar los datos institucionales disponibles: licencias médicas (patrón, diagnósticos, duración, sector, turno); accidentes e incidentes laborales; rotación y ausentismo; denuncias por acoso laboral o violencia (Ley 20.607, Ley Karin); resultados del CEAL-SM/SUSESO y su plan de acción; evaluaciones de riesgo psicosocial; protocolos 24h o de crisis activados y su seguimiento. Las licencias médicas no capturan el malestar no certificado; las denuncias no capturan el acoso no denunciado.
Paso 3. Leer el clima laboral y las relaciones organizacionales: calidad del liderazgo (apoyo del supervisor, justicia organizacional, claridad de rol); clima de seguridad psicológica (¿se puede expresar vulnerabilidad sin represalias?); dinámicas de equipo (apoyo entre pares, aislamiento, conflictos); cultura preventiva (¿se habla del suicidio o se silencia? ¿hay estigma?); respuesta institucional ante crisis (¿se contiene o se sanciona?). Herramientas: resultados del CEAL-SM/SUSESO, grupos focales con trabajadores, entrevistas con supervisores y delegados de prevención, observación de reuniones y espacios de trabajo.`
    },
    {
      id: 'LAB-T13',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.3 Protocolo de diagnóstico laboral — Pasos 4 a 6',
      pagina: '7-8',
      contenido: `Paso 4. Caracterizar los factores de riesgo y los recursos institucionales en cinco dimensiones: factores de riesgo individuales (ideación, intentos previos, depresión, consumo, duelo); factores de riesgo organizacionales (sobrecarga, falta de autonomía, inseguridad contractual, turnos, aislamiento, acoso); factores de riesgo del entorno (acceso a medios letales en la faena, altura, maquinaria, sustancias); factores de riesgo institucionales (ausencia de protocolo de crisis, coordinación fallida con la red de salud, ausencia de postvención); recursos protectores (apoyo del supervisor, cohesión de equipo, estabilidad contractual, programas de bienestar, acceso a COC/IST).
Paso 5. Aplicar tamizaje cuando corresponda y con ruta de derivación: PHQ-9 ítem 9 como tamizaje inicial de ideación; C-SSRS (aproximadamente 5 minutos) para evaluar severidad suicida; instrumentos de burnout (MBI-GS, CBI); AUDIT/DAST para consumo. Regla operativa: un tamizaje sin ruta de derivación definida es una intervención fallida. El tamizaje debe ir acompañado de un responsable, un plazo y un destino claro (COC, IST, mutual, urgencia).
Paso 6. Formular el nivel de riesgo laboral y la hipótesis institucional: el nivel de riesgo no se formula solo por el trabajador, sino por la capacidad de la organización para contenerlo. Un trabajador con ideación pasiva en una empresa con protocolo de crisis, apoyo del supervisor y acceso a COC tiene un riesgo laboral menor que un trabajador con la misma ideación en una faena sin protocolo, con aislamiento y cultura de estigma.`
    },
    {
      id: 'LAB-T14',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.3 Protocolo de diagnóstico laboral — Pasos 7 a 9',
      pagina: '8-9',
      contenido: `Paso 7. Traducir el diagnóstico en acciones institucionales priorizadas: para cada problema, definir qué cambia si la acción funciona (teoría de cambio), quién es responsable, con qué recursos y cómo se medirá. Acciones típicas: implementar o fortalecer el protocolo de crisis y postvención; capacitar a supervisores y delegados en detección de señales; ajustar condiciones de trabajo (carga, turnos, autonomía); activar la coordinación con COC/IST; retirar o asegurar medios letales en la faena; adaptar el puesto o la jornada.
Paso 8. Articular con la red intersectorial y con el marco normativo: organismos administradores (mutualidades, IST) para asistencia técnica y derivación; COC/CESFAM para continuidad de cuidados; SUSESO para el cumplimiento de la Circular 3873 y del protocolo de riesgos psicosociales; comités paritarios y delegados de prevención para la vigilancia; organizaciones comunitarias para espacios seguros y postvención territorial. La Circular 3873 establece que los organismos administradores deben entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo; el diagnóstico laboral debe verificar que esa atención efectivamente ocurra y que haya un responsable de seguimiento.
Paso 9. Documentar, reevaluar y ajustar: se documenta en el plan de acción del CEAL-SM/SUSESO, en el reglamento interno de orden, higiene y seguridad, en el plan de prevención de riesgos psicosociales y en la ficha del trabajador cuando corresponde. Debe incluir línea base, indicadores, responsables y plazos. Se reevalúa anualmente o ante cambios críticos: un intento, un suicidio, un aumento de licencias, la llegada de nuevos recursos, la implementación de la Ley Karin.`
    },
    {
      id: 'LAB-T15',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.4 Diccionario operacional laboral — Parte 1',
      pagina: '9',
      contenido: `Riesgo laboral: grado de vulnerabilidad de un trabajador o grupo determinado por la interacción entre factores individuales, organizacionales, del entorno e institucionales. Si aparece: no lo reduzca a un puntaje individual; evalúe la capacidad de la organización para contener.
Factores de riesgo psicosocial (FRPSL): condiciones inherentes al trabajo y relacionadas con la organización, el contenido y la realización de la tarea, que pueden afectar la salud mental. Si aparecen en el CEAL-SM/SUSESO con alto riesgo: la entidad empleadora debe implementar medidas de intervención, conforme al protocolo MINSAL.
Acoso laboral: toda conducta de agresión u hostigamiento reiterados, ejercida por el empleador o por uno o más trabajadores, que cause menoscabo, maltrato o humillación (Ley 20.607). Si aparece: es un factor de riesgo directo de suicidio; active el protocolo de la Ley 20.607, evalúe el riesgo individual y coordine con la mutualidad/IST.
Burnout: síndrome de agotamiento emocional, despersonalización y baja realización personal resultante del estrés crónico. Si aparece: es un predictor independiente de ideación suicida; no lo confunda con "cansancio" y evalúe riesgo suicida con C-SSRS.
Precariedad contractual: contratación a honorarios, subcontratación, plazos fijos encadenados, falta de protección social. Si aparece: es un factor de riesgo independiente; documente la condición y evalúe su impacto en el acceso a salud y en la búsqueda de ayuda.`
    },
    {
      id: 'LAB-T16',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.4 Diccionario operacional laboral — Parte 2',
      pagina: '9-10',
      contenido: `Ventana post-licencia: período crítico tras una licencia prolongada (más de 30 días) o un egreso hospitalario, especialmente si el retorno es sin adaptaciones. Si aparece: riesgo crítico; requiere plan de retorno gradual, contacto con el supervisor y evaluación de riesgo a los 30, 60 y 90 días.
Protocolo de crisis: procedimiento claro para abordar emergencias de salud mental, incluidos riesgos de suicidio, amenazas o intentos (Circular 3873). Si la organización no lo tiene: es una brecha institucional crítica; su instalación es prioridad.
Postvención laboral: acciones coordinadas tras un suicidio o intento en el lugar de trabajo: atención psicológica temprana a testigos, contención del contagio, comunicación responsable. Si ocurre un caso: la Circular 3873 obliga al organismo administrador a entregar atención psicológica temprana a quienes presencien el suicidio.
CEAL-SM/SUSESO: instrumento oficial chileno para medir los factores de riesgo psicosocial (54 preguntas, 12 dimensiones). Si aparece con alto riesgo: la organización debe implementar medidas de intervención y documentar el plan de acción.`
    },
    {
      id: 'LAB-T17',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.5 Interpretación de instrumentos en contexto laboral',
      pagina: '10',
      contenido: `C-SSRS (Columbia-Suicide Severity Rating Scale): instrumento de aproximadamente 5 minutos que evalúa severidad suicida. Pregunta gradual: 1) deseo de estar muerto o no despertar; 2) pensamientos activos no específicos; 3) ideación activa con método, sin plan ni intención; 4) ideación activa con intención de actuar, sin plan específico; 5) ideación activa con plan específico e intención; 6) conducta suicida. Regla operativa: un resultado positivo exige evaluación formal y derivación; no es un diagnóstico, es un disparador de decisiones.
PHQ-9 ítem 9: pregunta por pensamientos de muerte o autolesión. Un ítem 9 positivo no es diagnóstico de riesgo: es una señal para preguntar directamente y aplicar el C-SSRS. En contexto laboral, su valor está en abrir la conversación durante los controles de salud ocupacional.
CEAL-SM/SUSESO: cuestionario de 54 preguntas y 12 dimensiones que mide el riesgo psicosocial en el centro de trabajo. No mide riesgo suicida individual, pero identifica las condiciones organizacionales que lo amplifican (sobrecarga, falta de autonomía, acoso, apoyo insuficiente). Regla operativa: un resultado de alto riesgo psicosocial exige un plan de intervención organizacional, no solo derivaciones individuales.
Instrumentos de burnout (MBI-GS, CBI): aportan dimensión del desgaste profesional. Un puntaje alto de agotamiento emocional y cinismo obliga a evaluar ideación suicida y a revisar las condiciones de trabajo.
AUDIT/DAST: evalúan consumo de alcohol y drogas. El consumo problemático es un factor de riesgo consistente de conducta suicida; su tamizaje debe acompañarse de evaluación de riesgo.
Regla transversal: ninguna escala decide por el equipo. La escala ordena la pregunta; la decisión se toma con la observación del entorno, los informantes colaterales (supervisor, delegado de prevención, compañeros), los datos institucionales y la capacidad real de derivación.`
    },
    {
      id: 'LAB-T18',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta laboral 1 — Empresa privada: ejecutivo medio, reestructuración e inseguridad laboral',
      pagina: '10-12',
      contenido: `VIN-LAB-001 (viñeta ficticia). Empresa de servicios financieros, 800 trabajadores. Gerente de área comercial de 42 años, 12 años en la empresa (últimos 5 en cargo directivo), metas trimestrales agresivas, contrato indefinido con reestructuración anunciada y rumores de despidos masivos. Insomnio de conciliación y mantenimiento, irritabilidad marcada, anhedonia progresiva ("nada me motiva, todo es presión"). Reconoce ideación suicida pasiva recurrente ("a veces pienso que no valgo la pena, que mi familia estaría mejor sin mí"), niega plan activo pero reconoce "pensar en cómo hacerlo si esto no cambia". Antecedente: episodio depresivo mayor hace 3 años, tratado 8 meses con ISRS, alta sin seguimiento; consumo de alcohol aumentado ("2–3 copas nocturnas para dormir"). Vive con esposa e hijos de 12 y 14 años; relación tensa por ausencias laborales. Contexto organizacional: reestructuración anunciada con 15 % de la dotación a desvincular en seis meses, metas trimestrales aumentadas 20 % sin ajuste de recursos, clima de incertidumbre y vigilancia mutua. Examen mental: ánimo hipotímico, discurso lentificado, ideación suicida pasiva tipo 2, niega plan activo, insight parcial ("sé que no estoy bien, pero no tengo tiempo para enfermarme"). PHQ-9: 18 (moderadamente severo), ítem 9 = 2. Licencia médica actual de 15 días por "estrés laboral", sin derivación a COC.
Factores protectores: esposa involucrada que detecta cambios y presiona consulta; hijos como factor disuasorio ("no quiero que me vean así"); historial de respuesta parcial a ISRS previos; acepta evaluación psiquiátrica tras insistencia de la esposa; la empresa cuenta con seguro complementario de salud mental (no activado).
Hipótesis: riesgo laboral alto por depresión recurrente, ideación pasiva persistente, estresor laboral agudo (reestructuración y despido inminente), consumo de alcohol, aislamiento e insight parcial. La licencia médica sin derivación a COC constituye una oportunidad perdida de intervención. La capacidad institucional de contención es parcial: hay seguro complementario no activado y no hay protocolo de crisis documentado.
Resolución modelo: delimitar objeto; revisar datos institucionales (reestructuración con 15 % de dotación a desvincular; metas aumentadas 20 %; licencia por estrés sin derivación a COC); leer clima laboral (incertidumbre, vigilancia mutua, ausencias laborales, relación familiar tensa); caracterizar factores y recursos; aplicar tamizaje (PHQ-9 ítem 9 positivo; C-SSRS compatible con ideación pasiva tipo 2); formular nivel alto; traducir en acciones (activar derivación a COC, elaborar Plan de Seguridad con la esposa, asegurar retiro de medios del domicilio, coordinar con la empresa un plan de retorno con adaptaciones y activar seguro complementario); articular con red intersectorial (COC, mutualidad/IST, empresa; verificar que la derivación ocurra en menos de 72 horas); documentar y reevaluar (acceso real a medios letales, capacidad de decisión y riesgo de imitación en el equipo directivo).`
    },
    {
      id: 'LAB-T19',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta laboral 2 — Servicio público: acoso laboral y precariedad contractual',
      pagina: '12-13',
      contenido: `VIN-LAB-002 (viñeta ficticia). Servicio público regional, 200 funcionarios. Administrativa de 38 años, contrata a honorarios renovada anualmente hace cinco años, sin estabilidad laboral. Jefa de sección con estilo autoritario: humillaciones públicas, asignación de tareas imposibles, vigilancia excesiva y amenazas veladas de no renovación. Reconoce ideación suicida pasiva recurrente ("a veces pienso que mejor no estar, que nadie me extrañaría"), niega plan activo pero reconoce "pensar en desaparecer". Antecedente: depresión mayor reactiva hace dos años, tras denuncia de acoso archivada; tratamiento de 10 meses y alta sin seguimiento. Vive sola, con madre adulta mayor dependiente a cargo; hermana en otra región, contacto semanal. Clima laboral: "cultura del miedo", denuncias previas archivadas, rotación alta en la unidad (cinco salidas en 18 meses), testigos silenciosos por miedo a represalias. Examen mental: ánimo deprimido, ansiedad anticipatoria marcada, ideación suicida pasiva tipo 1, insight preservado, niega plan activo. PHQ-9: 16 (moderadamente severo), ítem 9 = 1. Licencia médica de 30 días por "cuadro ansioso-depresivo", sin derivación a COC.
Factores protectores: insight preservado y reconocimiento del malestar; hermana como apoyo emocional; adherencia a controles médicos previos; sin consumo de sustancias; conciencia de derechos (conoce la Ley 20.607 sobre acoso laboral, aunque no denuncia por miedo).
Hipótesis: riesgo laboral moderado-alto por acoso laboral crónico, precariedad contractual, ideación pasiva recurrente, aislamiento y ausencia de red de apoyo organizacional. La impunidad de las denuncias previas y la falta de protección efectiva configuran un entorno que sostiene el riesgo. La capacidad institucional de contención es crítica: el acoso es ejercido por la jefa y las denuncias han sido archivadas.
Resolución modelo: delimitar objeto; revisar datos institucionales (contrata a honorarios por cinco años; denuncia de acoso archivada; rotación alta: cinco salidas en 18 meses; licencia sin derivación a COC); leer clima laboral ("cultura del miedo", testigos silenciosos, impunidad de la jefa); caracterizar factores y recursos; aplicar tamizaje (PHQ-9 ítem 9 positivo; C-SSRS compatible con ideación pasiva tipo 1); formular nivel moderado-alto; traducir en acciones (activar derivación a COC, evaluar riesgo con C-SSRS, revisar acceso a medios, orientar denuncia Ley 20.607 con protección, y activar protocolo de riesgo psicosocial CEAL-SM); articular con red intersectorial (mutualidad/IST, SUSESO Circular 3873, COC; verificar protección legal del empleo); documentar y reevaluar (evaluación de riesgo psicosocial formal, protección legal y red de apoyo real disponible).`
    },
    {
      id: 'LAB-T20',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta laboral 3 — Docente: burnout severo, agresiones y licencia prolongada',
      pagina: '13-14',
      contenido: `VIN-LAB-003 (viñeta ficticia). Liceo municipal, 1.200 estudiantes. Profesora de lenguaje de 52 años, 28 años de docencia, 15 años en el mismo establecimiento, licencia médica de cinco meses por "trastorno mixto ansioso-depresivo severo". Antecedente: burnout progresivo de tres años (cursos de 42 alumnos, agresiones verbales de estudiantes y padres, exigencias administrativas crecientes, "no doy abasto"). Episodio depresivo mayor severo actual (tercer episodio), en tratamiento con venlafaxina 225 mg + quetiapina 150 mg + clonazepam 1 mg PRN (adherencia 85 %, supervisada por hija). Casada, dos hijos adultos; esposo comerciante, apoyo emocional pero "no entiende lo que me pasa". Antecedente familiar: madre con depresión severa, padre con alcoholismo. Motivo de consulta actual: "no aguanto más, cada mañana es una batalla, ya no quiero ir". Ideación suicida pasiva recurrente ("pienso en no ir más, en que termine todo"), niega plan activo pero "a veces pienso en cómo sería no estar". Examen mental: ánimo deprimido severo, labilidad afectiva, lentitud psicomotora, desesperanza ("ya di todo, no me queda nada"), insight parcial. PHQ-9: 22 (severo), ítem 9 = 2. Licencia médica vigente de 180 días, sin derivación efectiva a COC (lista de espera de ocho semanas).
Factores protectores: hijos adultos como factor disuasorio; esposo presente; adherencia farmacológica supervisada; psiquiatra tratante activo con ajuste reciente de dosis; excolegas que mantienen contacto; fe religiosa como freno ("Dios me dio esta cruz, debo aguantar").
Hipótesis: riesgo laboral alto por depresión severa recurrente, burnout crónico, ideación pasiva persistente, antecedente familiar, insight deteriorado y gap de derivación a COC. Los datos del CEAL-SM/SUSESO muestran que más del 75 % de los centros educativos presenta alto riesgo psicosocial, lo que convierte a la escuela en un entorno que amplifica la vulnerabilidad docente. La ventana post-licencia es crítica: el retorno sin adaptaciones ni seguimiento estructurado expone a la trabajadora a un período de máxima vulnerabilidad.
Resolución modelo: delimitar objeto; revisar datos institucionales (42 alumnos por curso; agresiones verbales; licencia de 180 días; lista de espera de ocho semanas para COC); leer clima laboral (exigencias administrativas crecientes, agresiones, "no doy abasto"; apoyo familiar limitado); caracterizar factores y recursos; aplicar tamizaje (PHQ-9 severo con ítem 9 positivo; C-SSRS compatible con ideación pasiva recurrente); formular nivel alto; traducir en acciones (derivación prioritaria a COC, Plan de Seguridad con la hija y el esposo, evaluación de adaptaciones laborales, coordinación con el SLEP para apoyo institucional); articular con red intersectorial (COC, SLEP, mutualidad/IST; evaluar riesgo de imitación en la comunidad escolar); documentar y reevaluar (viabilidad de reincorporación gradual, red de apoyo institucional real y seguimiento a los 30, 60 y 90 días).`
    },
    {
      id: 'LAB-T21',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      titulo: '1.6 Viñeta laboral 4 — Trabajador de faena aislada: turnos, aislamiento y acceso a medios',
      pagina: '14-16',
      contenido: `VIN-LAB-004 (viñeta ficticia). Faena minera en zona austral, turno 14x14. Operador de equipos pesados de 38 años, 10 años en la empresa, soltero, vive en campamento. Ingreso voluntario a consulta médica del campamento por "insomnio, ansiedad, ganas de no estar". Ideación suicida activa con plan condicional ("si el próximo turno no mejora, me lanzo desde el cerro o me ahorco en la pieza"), con acceso a cuerdas, altura y medicamentos PRN. Antecedente: intento previo hace tres años con acceso a medios de alta letalidad, hallado por un compañero, internación de tres días, alta sin seguimiento a COC. Consumo de alcohol de riesgo (AUDIT 16, patrón binge en descansos), cannabis ocasional "para dormir". Vive en campamento con pieza compartida; aislamiento familiar (padres fallecidos, hermanos en otras regiones, contacto esporádico por WhatsApp). Contexto laboral: metas de producción crecientes, dotación reducida, fatiga acumulada por turnos de 12 horas y 14 días seguidos, accidentes recientes en la faena, clima "macho" (pedir ayuda equivale a debilidad). Examen mental: ánimo hipotímico, irritabilidad, ideación suicida activa tipo 3 (con método), plan condicional, intención media-alta. PHQ-9: 20 (severo), ítem 9 = 3. C-SSRS: ideación tipo 3, plan condicional, intención media. La empresa cuenta con EPP completo, charlas mensuales de seguridad, psicólogo con visita mensual de cuatro horas (ratio 1:300), línea *4141 visible, pero protocolo de post-incidente inexistente.
Factores protectores: la empresa cuenta con psicólogo (aunque con ratio insuficiente) y línea *4141 visible; compañeros de turno detectaron cambios y alertaron al supervisor; supervisores capacitados en detección básica; seguro complementario de salud mental (no activado); el paciente acepta evaluación y "quiere dormir bien".
Hipótesis: riesgo laboral crítico por ideación activa con plan condicional, acceso a medios de alta letalidad, intento previo sin seguimiento, aislamiento extremo, cultura de estigma, fatiga crónica y consumo de riesgo. La convergencia de aislamiento geográfico y social, acceso a medios y ausencia de protocolo de post-incidente configura un escenario de altísima vulnerabilidad. La Circular N° 3873 de la SUSESO exige a los organismos administradores entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo, pero la faena carece incluso de un protocolo de post-incidente.
Resolución modelo: delimitar objeto; revisar datos institucionales (turno 14x14; intento previo sin seguimiento; psicólogo con ratio 1:300; ausencia de protocolo de post-incidente); leer clima laboral (cultura "macho", fatiga crónica, metas de producción crecientes, accidentes recientes); caracterizar factores y recursos; aplicar tamizaje (PHQ-9 severo con ítem 9 = 3; C-SSRS tipo 3 con plan condicional); formular nivel crítico; traducir en acciones (asegurar retiro o resguardo de medios: cuerdas, medicamentos, acceso a zonas de altura; derivación inmediata a COC o psiquiatría; Plan de Seguridad con el supervisor y un compañero de confianza; evaluación de cambio de turno o función); articular con red intersectorial (mutualidad/IST, COC, SUSESO Circular 3873; instalar protocolo de post-incidente en la faena); documentar y reevaluar (capacidad de decisión, riesgo de imitación en el turno y ausencia de protocolo de post-incidente).`
    },
    {
      id: 'LAB-T22',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.1 Qué observar sistemáticamente en la evaluación laboral',
      pagina: '16-17',
      contenido: `El diagnóstico laboral del riesgo suicida articula la observación del contexto organizacional con la reconstrucción biográfica y contextual del trabajador.
• Condiciones de trabajo y factores de riesgo psicosocial: modelos validados —demanda-control (Karasek), esfuerzo-recompensa (Siegrist) y demanda-recursos (Bakker y Demerouti)—, además de las 12 dimensiones del CEAL-SM/SUSESO que exige el protocolo MINSAL.
• Trayectoria laboral y exposiciones: antigüedad, historia de licencias médicas (patrón, diagnósticos, duración), accidentes e incidentes, exposiciones tóxicas o psicosociales, denuncias o conflictos, y rotación o cambios de cargo.
• Psicopatología actual en contexto laboral: síndrome depresivo o ansioso vinculado al trabajo, burnout (agotamiento, cinismo, ineficacia), consumo de sustancias asociado a jornada o turnos y síntomas psicóticos reactivos.
• Factores psicosociales organizacionales: clima laboral, liderazgo, apoyo de supervisores y pares, justicia organizacional (distributiva, procesal e interaccional), cultura de seguridad psicológica, violencia y acoso laboral (Ley 20.607, Ley Karin), conflicto de rol y autonomía.
• Factores extralaborales que impactan el trabajo: cargas familiares o de cuidado, situación económica y deudas, vivienda, red de apoyo y eventos vitales recientes.
• Vinculación laboral y proyecto vital: sentido del trabajo, identidad profesional, perspectivas de carrera o jubilación, transición al retiro y miedo al desempleo.
Señales de alerta que activan evaluación formal: verbalización de desesperanza o de ser una carga; ideación de muerte o desaparición; autolesiones no suicidas; entrega de pertenencias o despedidas; aislamiento social abrupto; descenso marcado del rendimiento; ausentismo progresivo; consumo creciente de alcohol o sustancias; insomnio severo persistente; agitación o impulsividad; antecedente de intento previo. La Circular N° 3873 de la SUSESO añade un mandato institucional: las entidades empleadoras deben gestionar los riesgos psicosociales y aplicar un protocolo contra la violencia y el acoso, y los organismos administradores deben entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo.
Preguntas concretas: "¿Ha pensado que sería mejor no estar o no despertar?"; "¿Ha tenido pensamientos de quitarse la vida?"; "¿Ha pensado en algún método?"; "¿Tiene acceso a eso ahora, en el trabajo o en la casa?"; "¿Ha hecho algún intento previo?"; "¿Qué pasó después de ese intento?"; "¿Qué lo ha detenido hasta ahora?"; "¿Quién lo acompañaría si las cosas empeoraran esta noche?"; "¿Estaría dispuesto a firmar un plan de seguridad y a entregar los medios letales que tenga a mano?"; "¿Ha dejado notas, regalado cosas o arreglado asuntos pendientes?".`
    },
    {
      id: 'LAB-T23',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.2 Información faltante: lista de chequeo mínima laboral',
      pagina: '17-18',
      contenido: `Todo diagnóstico laboral debe cerrar ocho áreas de información:
1) Condiciones de trabajo y riesgo psicosocial: demanda-control, esfuerzo-recompensa, apoyo social, claridad de rol, carga mental; jornada, turnos, horas extra, precariedad contractual; aplicación del CEAL-SM/SUSESO conforme al protocolo MINSAL.
2) Historia laboral y licencias: patrón de licencias médicas (frecuencia, diagnósticos, duración); accidentes o incidentes laborales; denuncias de acoso o conflictos; rotación o cambios de cargo.
3) Red de apoyo laboral: apoyo de supervisor y pares; clima de justicia organizacional; canales de denuncia seguros (Ley 20.607, Ley Karin); delegados de prevención y CPHS activos.
4) Tratamiento y adherencia: psicofármacos (cuáles, dosis, duración, adherencia); psicoterapia (tipo, frecuencia); derivación a COC o psiquiatría; lista de espera.
5) Consumo de sustancias: alcohol (AUDIT), benzodiacepinas, opioides, cannabis — patrón, frecuencia y relación con jornada o turnos.
6) Capacidad laboral y juicio: ¿entiende diagnóstico, pronóstico y opciones? ¿competencia para decisiones laborales (licencia, reincorporación, adaptaciones)?
7) Voluntad de seguridad laboral: ¿acepta Plan de Seguridad Laboral? ¿entrega medios? ¿acude a controles? ¿contacto 24/7 (línea *4141, COC, IST, mutual)?
8) Factores protectores laborales: sentido del trabajo e identidad profesional; proyectos laborales o futuros; apoyo de supervisor y pares; estabilidad contractual.
Regla operativa: si alguna de estas ocho áreas no está documentada, el diagnóstico laboral es incompleto. No debe cerrarse el contacto sin una fuente de información que la complete: registro de licencias SUSESO, informante colateral (supervisor, prevencionista, delegado de prevención, compañero), revisión de receta o coordinación con el organismo administrador.`
    },
    {
      id: 'LAB-T24',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.3 Formulación diferencial del riesgo laboral: criterios por nivel',
      pagina: '18',
      contenido: `La formulación integra los hallazgos en hipótesis jerarquizadas por nivel de riesgo laboral:
• Riesgo bajo: malestar laboral sin ideación, red de apoyo adecuada, condiciones de trabajo manejables, insight preservado.
• Riesgo moderado: ideación pasiva, estresores laborales identificables, red de apoyo parcial, insight preservado, sin plan ni medios.
• Riesgo alto: ideación activa sin plan concreto, factores laborales severos como acoso, burnout severo, precariedad extrema, intento previo, consumo de riesgo, insight parcial.
• Riesgo crítico: ideación activa con plan o medios, intento previo reciente, síntomas psicóticos, insight deteriorado, estresor laboral agudo como despido inminente, acoso agudo o accidente grave.
• Ventana post-licencia o post-egreso: retorno tras licencia superior a 30 días, reincorporación sin adaptaciones, gap de seguimiento superior a dos semanas, estresores laborales activos → crítica.
Reglas «si ocurre X, entonces Y»:
Si hay ideación activa con plan específico e intención (C-SSRS tipo 5) y acceso a medios en el lugar de trabajo, entonces el riesgo es crítico y debe asegurarse el retiro o resguardo de medios, la derivación inmediata y la activación del protocolo de crisis.
Si un trabajador presencia un suicidio en el lugar de trabajo, entonces el organismo administrador debe entregar atención psicológica temprana, conforme a la Circular N° 3873 de la SUSESO.
Si la evaluación CEAL-SM/SUSESO muestra alto riesgo psicosocial en un centro de trabajo, entonces la entidad empleadora debe implementar medidas de intervención, conforme al protocolo MINSAL.
Si hay un intento previo, entonces debe documentarse con método, letalidad y circunstancias, porque es el predictor individual más fuerte de muerte posterior.
Si hay acoso laboral, entonces debe activarse el protocolo de la Ley 20.607 y evaluarse el riesgo suicida asociado, porque el acoso crónico es un factor de riesgo independiente.
Si el trabajador minimiza o evade el episodio reciente, entonces el riesgo real puede estar subestimado y deben convocarse informantes colaterales (supervisor, prevencionista, delegado de prevención, compañeros).
Si la empresa carece de protocolo de post-incidente, entonces la capacidad de contención institucional está ausente y debe instalarse como prioridad.`
    },
    {
      id: 'LAB-T25',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.4 Instrumentos y fuentes de información para la evaluación laboral',
      pagina: '18-19',
      contenido: `• Entrevista clínico-laboral estructurada: estándar de referencia; incluye C-SSRS adaptada al contexto laboral, módulo de suicidio del MINI y entrevista psicosocial laboral.
• Escalas de cribado y tamizaje: PHQ-9 ítem 9, Maslach Burnout Inventory (MBI-GS), Copenhagen Burnout Inventory (CBI), JCQ (Job Content Questionnaire) de demanda-control, ERI (Effort-Reward Imbalance), AUDIT y DAST.
• CEAL-SM/SUSESO: instrumento oficial chileno para medir los factores de riesgo psicosocial: 54 preguntas y 12 dimensiones, más 34 preguntas sobre características de las personas; su aplicación es obligatoria conforme al protocolo MINSAL.
• ISO 45003:2021: orientaciones para integrar la gestión de riesgos psicológicos dentro del sistema de gestión de seguridad y salud ocupacional.
• Historia laboral y registros: licencias médicas (SUSESO, mutual, IST), certificados médicos, partes policiales (acoso), certificados IST, registros de mutual y partes de Carabineros.
• Informantes colaterales: supervisor, RRHH, prevencionista de riesgos, delegado de prevención, CPHS, compañeros con consentimiento, familia; corroboran ideación, plan, medios y adherencia.
• Registros objetivos: licencias SUSESO, registros mutual/IST, partes de Carabineros o fiscalía, certificados IST, liquidaciones de sueldo.
• Contexto epidemiológico: tasas de licencias de salud mental por sector, tasas de suicidio por ocupación, prevalencia de burnout y estrés laboral, brecha de tratamiento del 38,5 %.`
    },
    {
      id: 'LAB-T26',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      titulo: '2.5 Sesgos y errores frecuentes en la lectura laboral',
      pagina: '19',
      contenido: `Quince errores típicos comprometen el diagnóstico laboral:
1. Minimizar la ideación "pasiva" en contexto laboral cuando hay estresores laborales severos. Ejemplo: un trabajador dice "a veces pienso que no valgo la pena" y se interpreta como "está cansado por el turno"; no se pregunta por plan, medios ni intentos previos.
2. Confiar en "niega plan" sin verificar acceso a medios en el contexto laboral: altura, maquinaria, sustancias, vehículos, fármacos en botiquín.
3. Atribuir el riesgo solo a "problemas personales" e ignorar los determinantes laborales: acoso, burnout, precariedad e inseguridad contractual son determinantes independientes.
4. Subestimar el riesgo en ocupaciones de alta letalidad o aislamiento (minería, construcción, salud, transporte, fuerzas armadas, turnos 14x14), donde el acceso a medios, el aislamiento y la cultura de estigma se acumulan.
5. Ignorar un intento previo "leve" o "antiguo" en contexto laboral: es el predictor más fuerte, incluso si ocurrió fuera del trabajo.
6. No diferenciar burnout de depresión, cuando la comorbilidad es alta y requieren intervenciones distintas.
7. No evaluar la precariedad contractual como factor de riesgo independiente: honorarios, subcontratación, falsos independientes.
8. No evaluar el acoso laboral y la violencia psicológica como factor de riesgo suicida, conforme a la Ley 20.607 y al protocolo MINSAL.
9. Depender solo de escalas (PHQ-9, MBI) sin entrevista clínico-laboral.
10. No documentar la formulación de riesgo laboral (nivel, factores, Plan de Seguridad Laboral, seguimiento) en la ficha clínica y en la ficha del organismo administrador.
11. No activar el Plan de Seguridad Laboral ni la red de apoyo ante riesgo moderado-alto.
12. No evaluar la ventana post-licencia o post-egreso como factor crítico.
13. No retirar o asegurar medios letales en el contexto laboral (botiquines, vehículos, maquinaria, altura, sustancias).
14. No derivar a COC, psiquiatría o IST con prioridad ante riesgo alto o crítico.
15. No involucrar informantes laborales (supervisor, prevencionista, delegado de prevención, CPHS, compañeros) para corroborar ideación, plan, medios y adherencia cuando el trabajador minimiza o el insight está deteriorado.`
    },
    {
      id: 'LAB-T27',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.1–3.2 Diagnóstico laboral y modelos teóricos de riesgo psicosocial',
      pagina: '19-20',
      contenido: `3.1 Diagnóstico laboral del riesgo suicida: proceso sistemático de identificación, análisis y priorización de los factores organizacionales, psicosociales, contractuales y de servicios que configuran la vulnerabilidad al suicidio en un trabajador, para orientar intervenciones clínico-laborales intersectoriales. No es un diagnóstico clínico agregado ni una encuesta de clima: es una lectura del entorno laboral que combina datos, normativa, narrativas y recursos institucionales.
3.2 Factores de riesgo psicosociales laborales (modelos teóricos):
• Demanda-Control (Karasek): la combinación de alta demanda y bajo control genera strain elevado.
• Esfuerzo-Recompensa (Siegrist): alto esfuerzo con baja recompensa produce desequilibrio.
• Demanda-Recursos (Bakker y Demerouti): burnout como resultado de altas demandas con bajos recursos.
• Justicia organizacional: distributiva, procesal e interaccional.
• Cultura de seguridad psicológica: permiso para expresar vulnerabilidad sin represalias.
El CEAL-SM/SUSESO operacionaliza 12 dimensiones de riesgo psicosocial en el contexto chileno.`
    },
    {
      id: 'LAB-T28',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.3–3.4 Precariedad contractual y acoso laboral',
      pagina: '20-21',
      contenido: `3.3 Precariedad contractual como factor de riesgo independiente: la contratación a honorarios, la subcontratación, los falsos independientes, los contratos a plazo fijo encadenados y el trabajo en plataformas digitales generan inestabilidad de ingresos, ausencia de protección social, barreras de acceso a salud, miedo a represalias al denunciar y exclusión de beneficios. La Guía Metodológica de SUSESO (junio 2025) reconoce que la flexibilización de las condiciones de empleo y la mayor inseguridad laboral son parte de las transformaciones que han hecho emerger los factores de riesgo psicosocial como un desafío mayor de la salud ocupacional.
3.4 Acoso laboral y violencia psicológica: la Ley 20.607 define el acoso laboral como toda conducta de agresión u hostigamiento reiterados, ejercida por el empleador o por uno o más trabajadores, en contra de otro u otros, por cualquier medio, que tenga como resultado para el o los afectados su menoscabo, maltrato o humillación, o bien que amenace o perjudique su situación laboral o sus oportunidades en el empleo. Puede ser vertical descendente (jefe a subalterno), horizontal (entre pares) o vertical ascendente (subalterno a jefe). Consecuencias: depresión, ansiedad, estrés postraumático, ideación suicida, consumo de sustancias y abandono laboral. La Ley 21.643 (Ley Karin) avanzó en la prevención del acoso laboral y la violencia en el trabajo. La Circular N° 3873 de la SUSESO exige a las entidades empleadoras aplicar un protocolo contra la violencia y el acoso.`
    },
    {
      id: 'LAB-T29',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.5–3.6 Burnout y ventana post-licencia laboral',
      pagina: '21',
      contenido: `3.5 Burnout laboral como factor de riesgo: síndrome resultante del estrés crónico no manejado, con agotamiento emocional, despersonalización o cinismo y baja realización personal (Maslach). Predictor independiente de ideación e intentos suicidas, más allá de la depresión. Sectores de mayor riesgo: salud, educación, servicios sociales, fuerzas armadas, policía, centros de llamadas, minería y construcción. En Chile, más del 75 % de los centros educativos presenta alto riesgo psicosocial según el CEAL-SM/SUSESO. El metaanálisis de factores laborales asociados al suicidio identifica el burnout con un 6,4 % de peso.
3.6 Ventana post-licencia o post-egreso laboral: período crítico tras una licencia médica prolongada (más de 30 días) o un egreso hospitalario: retorno sin adaptaciones, gap de seguimiento superior a dos semanas y estresores laborales activos. Requiere plan de retorno gradual, adaptaciones de puesto, carga y horario, contacto con el supervisor y el prevencionista en la primera y segunda semana, y evaluación de riesgo a los 30, 60 y 90 días.`
    },
    {
      id: 'LAB-T30',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.7–3.8 Plan de Seguridad Laboral y postvención',
      pagina: '21-22',
      contenido: `3.7 Plan de Seguridad Laboral (adaptación de Stanley & Brown): documento escrito y consensuado que ordena seis pasos: 1) señales de aviso personales en el contexto laboral ("cuando me asignan X tarea", "cuando mi jefe me habla de cierta manera"); 2) estrategias de afrontamiento internas (técnicas de respiración en el puesto, pausa activa, contacto con un par); 3) contactos sociales distractores laborales (compañero de confianza, delegado de prevención); 4) contactos de apoyo familiar o amigos; 5) profesionales y líneas de crisis (*4141, IST, mutual, COC, urgencia, supervisor de confianza, delegado de prevención); 6) retiro o aseguramiento de medios letales en la faena y el domicilio; 7) razón para vivir vinculada al proyecto laboral ("mi equipo", "mi jubilación", "mi proyecto"). Se firma con el trabajador, un supervisor de confianza y el psicólogo del IST o del organismo administrador. El SPI+ con seguimiento telefónico reduce un 45 % las conductas suicidas a seis meses (OR 0,56) y más que duplica la probabilidad de asistir a tratamiento ambulatorio (OR 2,06) (Stanley et al., 2018).
3.8 Postvención laboral: conjunto de acciones coordinadas tras un suicidio o un intento en el lugar de trabajo: atención psicológica temprana a quienes presenciaron el suceso, contención del contagio, comunicación responsable, activación de redes de apoyo y evaluación de riesgo en compañeros y supervisores. La Circular N° 3873 de la SUSESO obliga a los organismos administradores a entregar atención psicológica temprana a quienes presencien un suicidio en el trabajo. La Estrategia Nacional 2025–2034 reconoce que las organizaciones deben equilibrar la continuidad operativa con el apoyo a las personas afectadas.`
    },
    {
      id: 'LAB-T31',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.9–3.11 Brecha de tratamiento, vigilancia ocupacional y trabajador mayor',
      pagina: '22',
      contenido: `3.9 Brecha de tratamiento en población trabajadora: solo el 38,5 % de las personas con diagnóstico de trastorno mental recibe atención en salud mental en Chile (Vicente et al., 2016). En trabajadores, las barreras incluyen horarios incompatibles, permisos, estigma laboral y miedo a repercusiones en la estabilidad del empleo. La brecha no es solo de recursos: es también de diseño, porque un servicio que existe pero es inaccesible en horario o en distancia equivale, para el trabajador, a un servicio inexistente.
3.10 Vigilancia de la salud ocupacional como oportunidad de pesquisa: la vigilancia de la salud laboral (IST, mutual, empresa) es un punto crítico para la pesquisa, la intervención breve y la derivación. El tamizaje con PHQ-9 ítem 9 y con instrumentos de burnout en los controles periódicos permite detectar señales antes de que se conviertan en crisis. La aplicación obligatoria del CEAL-SM/SUSESO convierte a la organización en un espacio de diagnóstico psicosocial, no solo de vigilancia individual.
3.11 Trabajador mayor post-licencia o post-egreso: la población laboral envejecida acumula comorbilidad médica, polifarmacia, duelo laboral (pérdida de rol o identidad), transición al retiro, edadismo y cargas de cuidado. Requiere evaluación geriátrico-laboral integral, plan de retorno o adaptación y seguimiento post-egreso. En el trabajador mayor, el deseo de no despertar nunca se interpreta como "cansancio propio de la edad": se evalúa como ideación suicida en un contexto de pérdida de rol, dolor y aislamiento.`
    },
    {
      id: 'LAB-T32',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: '3.12 Modelo de gestión de riesgos psicosociales (CEAL-SM / ISO 45003 / Circular 3873)',
      pagina: '22',
      contenido: `Chile cuenta con un marco normativo consolidado:
• Protocolo de Vigilancia de Riesgos Psicosociales del MINSAL (2013, actualizado en 2017 y 2023): hace obligatoria la medición y la intervención de los factores de riesgo psicosocial, incluyendo violencia y acoso.
• CEAL-SM/SUSESO: instrumento oficial, validado con 54 preguntas y 12 dimensiones.
• Guía Metodológica del Sistema de Gestión de Riesgos Psicosociales Laborales (SUSESO, junio 2025): operacionaliza la implementación gradual mediante un marco de gobernanza y requisitos técnicos.
• ISO 45003:2021: marco internacional para integrar la salud psicológica en el sistema de gestión de seguridad y salud ocupacional.
• Circular N° 3873: mandato específico de asistencia técnica para disminuir el riesgo de suicidio en el trabajo, con cuatro ejes de acción y acciones específicas para las entidades empleadoras.
La gestión del riesgo suicida en el trabajo no empieza en la consulta: empieza en la evaluación obligatoria de riesgos psicosociales que la ley exige a cada centro de trabajo.`
    },
    {
      id: 'LAB-T33',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      titulo: 'Cierre — Articulación diagnóstica con las otras tres áreas',
      pagina: '22-23',
      contenido: `El diagnóstico laboral no es un fin en sí mismo: su utilidad está en activar intervenciones coordinadas (Plan de Seguridad Laboral, adaptaciones de puesto, derivación, tratamiento, seguimiento y cultura preventiva) en los cuatro ámbitos donde la persona vive, trabaja, estudia y convive. Los trastornos mentales representan el 30,9 % de las licencias médicas en Chile, los factores psicosociales laborales son determinantes independientes del riesgo suicida, y la ventana post-licencia es crítica. La restricción de medios, el Plan de Seguridad Laboral, la gestión obligatoria de riesgos psicosociales (CEAL-SM/SUSESO), la Circular 3873 y la derivación efectiva a COC o IST solo funcionan si el diagnóstico laboral se traduce en acciones coordinadas en los cuatro ámbitos simultáneamente.
Frases modelo:
1. "El diagnóstico laboral aporta la evaluación de riesgos psicosociales y el plan de retorno; el diagnóstico clínico aporta el nivel de riesgo individual y las medidas inmediatas."
2. "Sin gestión de riesgos psicosociales, el lugar de trabajo es un entorno que amplifica el riesgo; sin clínica, el trabajador detectado no tiene a dónde ser derivado."
3. "La restricción de medios en la faena y el Plan de Seguridad Laboral son intervenciones que solo se sostienen si la empresa, el organismo administrador y el sistema de salud actúan coordinadamente."
4. "La postvención laboral y la continuidad de cuidados clínicos son dos mitades de la misma respuesta: ninguna funciona sin la otra."
Tabla de articulación:
Clínica: trabajador en tratamiento; derivación COC/psiquiatría ↔ IST/mutual. Lo laboral aporta detección temprana en vigilancia de salud, adaptaciones del puesto (carga, horarios, tareas), baja y alta coordinadas, prevención psicosocial organizacional. Necesita del clínico: diagnóstico, tratamiento, informe de aptitud con restricciones o adaptaciones, certificado de licencia, plan de retorno gradual.
Educativa: docente o trabajador de la educación; estudiante como futuro trabajador. Lo laboral aporta detección temprana en vigilancia de salud docente, adaptaciones del puesto (carga, cursos, horarios), formación en autocuidado, protocolo 24h MINSAL/MINEDUC. Necesita de lo educacional: diagnóstico, tratamiento, certificado de licencia, informe de aptitud, plan de retorno.
Comunitaria: trabajador que reside en la comunidad; condiciones laborales que impactan la salud mental territorial. Lo laboral aporta vigilancia de factores laborales en la población local (precariedad, turnos, exposición a tóxicos), apoyo a familias, empresas como actores territoriales. Necesita de lo comunitario: mapeo de riesgo territorial, organizaciones de base, espacios seguros, líderes gatekeepers, postvención comunitaria, presupuesto municipal.`
    }
  ],

  preguntas: [
    // ===== APARTADO 1 =====
    {
      id: 'LAB-Q01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '2-3',
      subtema: 'Trastornos mentales y licencias médicas',
      dificultad: 'media',
      escenario: 'En 2025, los trastornos mentales y del comportamiento encabezaron las licencias médicas emitidas en Chile. El equipo de salud ocupacional pregunta qué porcentaje representaron.',
      pregunta: '¿Qué porcentaje de todas las licencias médicas en Chile durante 2025 correspondió a trastornos mentales y del comportamiento?',
      opciones: {
        A: 'El cuarenta coma nueve por ciento de todas las licencias',
        B: 'El treinta coma nueve por ciento de todas las licencias',
        C: 'El veinte coma nueve por ciento de todas las licencias',
        D: 'El cincuenta coma nueve por ciento de todas las licencias'
      },
      correcta: 'B',
      explicacion: 'Pág. 2-3, Dato 2: los trastornos mentales y del comportamiento constituyeron el 30,9 % de todas las licencias médicas emitidas en Chile durante 2025, seguidas por trastornos musculoesqueléticos (17,5 %) y enfermedades respiratorias (14,3 %).'
    },
    {
      id: 'LAB-Q02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '3',
      subtema: 'Suicidios ocurridos en el lugar de trabajo',
      dificultad: 'media',
      escenario: 'De los 11.435 suicidios registrados en Chile entre 2018 y 2023, algunos ocurrieron en el lugar de trabajo. El equipo pregunta qué porcentaje representa.',
      pregunta: '¿Qué porcentaje de los suicidios en Chile entre 2018 y 2023 ocurrió en el lugar de trabajo?',
      opciones: {
        A: 'El cuatro coma ocho por ciento de los suicidios',
        B: 'El dos coma ocho por ciento de los suicidios',
        C: 'El uno coma ocho por ciento de los suicidios',
        D: 'El tres coma ocho por ciento de los suicidios'
      },
      correcta: 'C',
      explicacion: 'Pág. 3, Dato 3: de los 11.435 suicidios registrados en Chile entre 2018 y 2023, el 1,8 % ocurrió en el lugar de trabajo (204 casos) (Universidad San Sebastián, 2025).'
    },
    {
      id: 'LAB-Q03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '3-4',
      subtema: 'Metaanálisis: depresión como factor principal',
      dificultad: 'media',
      escenario: 'Un metaanálisis con diez estudios identificó los factores laborales predominantes asociados al suicidio. El equipo pregunta qué porcentaje corresponde a la depresión.',
      pregunta: '¿Qué porcentaje del metaanálisis de factores laborales asociados al suicidio corresponde a la depresión?',
      opciones: {
        A: 'La depresión con un veintinueve coma tres por ciento',
        B: 'La depresión con un diecinueve coma tres por ciento',
        C: 'La depresión con un nueve coma tres por ciento',
        D: 'La depresión con un doce coma tres por ciento'
      },
      correcta: 'B',
      explicacion: 'Pág. 3-4, Dato 6: los factores laborales predominantes asociados al suicidio son depresión (19,3 %), acoso moral o bullying (16,1 %), ausencia de ocio (12,9 %), estrés (9,6 %), sobrecarga profesional (9,6 %), burnout (6,4 %), aislamiento social (6,4 %) y falta de autonomía (3,2 %).'
    },
    {
      id: 'LAB-Q04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '4-5',
      subtema: 'Vigencia de la Circular 3873 de la SUSESO',
      dificultad: 'media',
      escenario: 'La Circular N° 3873 de la SUSESO incorpora un nuevo número 19 sobre asistencia técnica para disminuir el riesgo de suicidio en el lugar de trabajo. El equipo necesita saber desde cuándo está vigente.',
      pregunta: '¿Desde cuándo está vigente la Circular N° 3873 de la SUSESO sobre asistencia técnica para disminuir el riesgo de suicidio en el lugar de trabajo?',
      opciones: {
        A: 'Vigente desde el uno de junio de dos mil veinticinco',
        B: 'Vigente desde el uno de enero de dos mil veinticinco',
        C: 'Vigente desde el uno de julio de dos mil veinticinco',
        D: 'Vigente desde el uno de diciembre de dos mil veinticinco'
      },
      correcta: 'D',
      explicacion: 'Pág. 4-5, Dato 7: la Circular N° 3873 de la SUSESO, publicada el 6 de agosto de 2025, está vigente desde el 1 de diciembre de 2025.'
    },
    {
      id: 'LAB-Q05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '5',
      subtema: 'CEAL-SM/SUSESO: preguntas y dimensiones',
      dificultad: 'media',
      escenario: 'El comité paritario pregunta por las características del CEAL-SM/SUSESO, el instrumento oficial para medir los factores de riesgo psicosocial en Chile.',
      pregunta: '¿Cuántas preguntas y dimensiones tiene el CEAL-SM/SUSESO, instrumento oficial de medición de riesgo psicosocial?',
      opciones: {
        A: 'Cuestionario de sesenta y cuatro preguntas y doce dimensiones',
        B: 'Cuestionario de cincuenta y cuatro preguntas y diez dimensiones',
        C: 'Cuestionario de cincuenta y cuatro preguntas y doce dimensiones',
        D: 'Cuestionario de cuarenta y cuatro preguntas y doce dimensiones'
      },
      correcta: 'C',
      explicacion: 'Pág. 5, Dato 10: el instrumento oficial de medición es el CEAL-SM/SUSESO, un cuestionario validado con 54 preguntas y 12 dimensiones de riesgo psicosocial, obligatorio desde el 1 de enero de 2023.'
    },
    {
      id: 'LAB-Q06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '10-12',
      subtema: 'Viñeta 1: ejecutivo medio, reestructuración e inseguridad laboral',
      dificultad: 'alta',
      escenario: 'Un gerente comercial de 42 años con depresión mayor previa, consumo nocturno de alcohol e ideación pasiva enfrenta una reestructuración con 15 % de despidos; tiene licencia médica de 15 días sin derivación a COC ni protocolo de crisis activo.',
      pregunta: '¿Qué nivel de riesgo laboral y brecha institucional central formula el manual para este caso?',
      opciones: {
        A: 'Riesgo alto; licencia sin derivación a COC y seguro complementario no activado',
        B: 'Riesgo bajo; reestructuración laboral es estresor normativo sin impacto clínico',
        C: 'Riesgo moderado; negación de plan activo descarta necesidad de derivación urgente',
        D: 'Riesgo crítico; solo por tener cargo directivo en empresa de servicios financieros'
      },
      correcta: 'A',
      explicacion: 'Pág. 10-12 (VIN-LAB-001): riesgo laboral alto por depresión recurrente, ideación pasiva persistente, estresor laboral agudo (reestructuración), consumo de alcohol e insight parcial; la licencia médica sin derivación a COC es una oportunidad perdida y la capacidad institucional de contención es parcial.'
    },
    {
      id: 'LAB-Q07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '12-13',
      subtema: 'Viñeta 2: servicio público, acoso laboral y precariedad contractual',
      dificultad: 'alta',
      escenario: 'Una funcionaria administrativa a honorarios por cinco años sufre humillaciones públicas y amenazas de no renovación de su jefa, con denuncias previas archivadas, alta rotación en la unidad e ideación pasiva recurrente.',
      pregunta: '¿Por qué la capacidad institucional de contención se califica como crítica en este caso?',
      opciones: {
        A: 'Porque el acoso es ejercido por la jefatura y las denuncias previas fueron archivadas',
        B: 'Porque la funcionaria tiene insight preservado y conoce la Ley 20.607',
        C: 'Porque la licencia médica de treinta días ya resuelve el conflicto organizacional',
        D: 'Porque el servicio público cuenta con baja rotación y clima de seguridad psicológica'
      },
      correcta: 'A',
      explicacion: 'Pág. 12-13 (VIN-LAB-002): riesgo laboral moderado-alto; la capacidad institucional de contención es crítica porque el acoso vertical es ejercido por la propia jefa y las denuncias anteriores han sido archivadas en una cultura del miedo.'
    },
    {
      id: 'LAB-Q08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '13-14',
      subtema: 'Viñeta 3: docente con burnout severo y ventana post-licencia',
      dificultad: 'alta',
      escenario: 'Una profesora de lenguaje de 52 años lleva 180 días de licencia por depresión severa tras tres años de burnout con cursos de 42 alumnos y agresiones verbales, esperando ocho semanas para COC.',
      pregunta: '¿Qué condición convierte el eventual reintegro de esta docente en un período de máxima vulnerabilidad?',
      opciones: {
        A: 'La ventana post-licencia si retorna sin adaptaciones ni seguimiento estructurado',
        B: 'El tiempo de antigüedad docente acumulado en el mismo establecimiento',
        C: 'La supervisión farmacológica realizada por su hija adulta en el hogar',
        D: 'El contacto ocasional que mantiene con excolegas del establecimiento'
      },
      correcta: 'A',
      explicacion: 'Pág. 13-14 (VIN-LAB-003): en un contexto donde más del 75 % de los centros educativos presenta alto riesgo psicosocial (CEAL-SM/SUSESO), la ventana post-licencia tras 180 días es crítica si el retorno ocurre sin adaptaciones de puesto ni seguimiento a 30, 60 y 90 días.'
    },
    {
      id: 'LAB-Q09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y laboral',
      pagina: '14-16',
      subtema: 'Viñeta 4: faena aislada, plan condicional y acceso a medios',
      dificultad: 'alta',
      escenario: 'Un operador minero en turno 14x14 con intento previo sin seguimiento presenta ideación activa con plan condicional, acceso a cuerdas y altura en campamento, consumo de alcohol (AUDIT 16) y cultura «macho», en una faena sin protocolo de post-incidente.',
      pregunta: '¿Qué nivel de riesgo laboral y medida inmediata prioritaria establece el manual?',
      opciones: {
        A: 'Riesgo crítico; retirar o resguardar medios letales y derivar de inmediato',
        B: 'Riesgo moderado; esperar la visita mensual de cuatro horas del psicólogo',
        C: 'Riesgo alto; mantener el turno 14x14 con charlas mensuales de seguridad',
        D: 'Riesgo bajo; el ingreso voluntario a consulta médica descarta peligro agudo'
      },
      correcta: 'A',
      explicacion: 'Pág. 14-16 (VIN-LAB-004): riesgo laboral crítico por ideación activa tipo 3 con plan condicional, acceso a medios de alta letalidad, intento previo sin seguimiento y aislamiento extremo; exige retiro/resguardo inmediato de medios, derivación urgente, Plan de Seguridad e instalación de protocolo de post-incidente.'
    },

    // ===== APARTADO 2 =====
    {
      id: 'LAB-Q10',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '7',
      subtema: 'Primer paso del protocolo de diagnóstico laboral',
      dificultad: 'media',
      escenario: 'El equipo de prevención de riesgos inicia el diagnóstico laboral del riesgo suicida y consulta el orden del protocolo de nueve pasos.',
      pregunta: '¿Cuál es el primer paso del protocolo de diagnóstico laboral según el manual?',
      opciones: {
        A: 'Delimitar el objeto y el nivel de análisis',
        B: 'Delimitar el área y el nivel de análisis',
        C: 'Delimitar el centro y el nivel de análisis',
        D: 'Delimitar el turno y el nivel de análisis'
      },
      correcta: 'A',
      explicacion: 'Pág. 7, Paso 1: delimitar el objeto y el nivel de análisis —centro de trabajo, área o departamento, turno, grupo ocupacional específico o caso individual en contexto laboral—. Sin esta delimitación, el diagnóstico se confunde con una evaluación clínica individual o con un diagnóstico comunitario de territorio.'
    },
    {
      id: 'LAB-Q11',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '7-8',
      subtema: 'Regla operativa del tamizaje laboral',
      dificultad: 'media',
      escenario: 'El equipo de salud ocupacional aplica un tamizaje de riesgo suicida en una empresa, pero no existe una ruta de derivación definida con responsable y plazo.',
      pregunta: 'En contexto laboral, ¿qué establece la regla operativa respecto de un tamizaje sin ruta de derivación definida?',
      opciones: {
        A: 'Es una intervención exitosa',
        B: 'Es una intervención fallida',
        C: 'Es una intervención opcional',
        D: 'Es una intervención suficiente'
      },
      correcta: 'B',
      explicacion: 'Pág. 7-8, Paso 5: regla operativa: un tamizaje sin ruta de derivación definida es una intervención fallida. El tamizaje debe ir acompañado de un responsable, un plazo y un destino claro (COC, IST, mutual, urgencia).'
    },
    {
      id: 'LAB-Q12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '8',
      subtema: 'Formulación del nivel de riesgo laboral',
      dificultad: 'alta',
      escenario: 'Dos trabajadores presentan la misma ideación pasiva, pero uno está en una empresa con protocolo de crisis, apoyo del supervisor y acceso a COC, mientras el otro está en una faena sin protocolo, con aislamiento y cultura de estigma.',
      pregunta: 'En el ámbito laboral, ¿cómo se formula el nivel de riesgo según el manual?',
      opciones: {
        A: 'Solo por el puntaje individual de las escalas de depresión y burnout',
        B: 'Ponderando al trabajador junto con la capacidad de la organización para contenerlo',
        C: 'Exclusivamente según los antecedentes clínicos previos a su ingreso laboral',
        D: 'Mediante el promedio de licencias médicas de toda la industria nacional'
      },
      correcta: 'B',
      explicacion: 'Pág. 8, Paso 6: el nivel de riesgo no se formula solo por el trabajador, sino por la capacidad de la organización para contenerlo (protocolo de crisis, apoyo de supervisión, acceso a red de salud y cultura preventiva).'
    },
    {
      id: 'LAB-Q13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '17-18',
      subtema: 'Lista de chequeo mínima laboral: ocho áreas',
      dificultad: 'media',
      escenario: 'Un psicólogo laboral evalúa a un trabajador en crisis, pero omite documentar su historial de licencias médicas, consumo de sustancias y red de apoyo en el trabajo antes de cerrar la atención.',
      pregunta: '¿Qué indica la regla operativa de la lista de chequeo mínima laboral frente a áreas no documentadas?',
      opciones: {
        A: 'El diagnóstico laboral es incompleto y no debe cerrarse sin una fuente que lo complete',
        B: 'El diagnóstico puede cerrarse si el trabajador niega un plan suicida activo',
        C: 'Las áreas faltantes se completan únicamente si ocurre una recaída posterior',
        D: 'Basta con registrar las condiciones contractuales para validar la evaluación'
      },
      correcta: 'A',
      explicacion: 'Pág. 17-18 (2.2): si alguna de las ocho áreas no está documentada, el diagnóstico laboral es incompleto y no debe cerrarse el contacto sin una fuente que la complete (registros SUSESO, informante colateral, receta u organismo administrador).'
    },
    {
      id: 'LAB-Q14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '18',
      subtema: 'Reglas «si ocurre X, entonces Y» ante suicidio presenciado',
      dificultad: 'media',
      escenario: 'Durante la jornada laboral ocurre un suicidio que es presenciado por varios compañeros de turno y supervisores del área.',
      pregunta: 'Según las reglas operacionales y la Circular N° 3873 de la SUSESO, ¿qué debe ocurrir de forma obligatoria?',
      opciones: {
        A: 'El organismo administrador debe entregar atención psicológica temprana a los testigos',
        B: 'La empresa debe mantener silencio absoluto y retomar turnos sin intervención externa',
        C: 'Se debe esperar la aplicación anual del CEAL-SM/SUSESO para evaluar al equipo',
        D: 'Solo corresponde derivar a quienes presenten licencia médica psiquiátrica previa'
      },
      correcta: 'A',
      explicacion: 'Pág. 18 (2.3) y Circular N° 3873 SUSESO: si un trabajador presencia un suicidio en el lugar de trabajo, el organismo administrador (mutualidad o IST) debe entregar atención psicológica temprana a quienes presenciaron el suceso.'
    },
    {
      id: 'LAB-Q15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico laboral',
      pagina: '19',
      subtema: 'Sesgos y errores frecuentes en la lectura laboral',
      dificultad: 'alta',
      escenario: 'Un trabajador en turno rotativo expresa «a veces pienso que no valgo la pena»; el equipo lo atribuye a cansancio por el turno y no indaga acceso a medios en la faena ni intentos previos.',
      pregunta: '¿Qué errores frecuentes del diagnóstico laboral ilustra directamente esta situación?',
      opciones: {
        A: 'Minimizar la ideación pasiva como cansancio y omitir verificación de medios e intentos',
        B: 'Sobreutilizar informantes colaterales y aplicar innecesariamente la escala C-SSRS',
        C: 'Sobredimensionar los determinantes organizacionales por sobre la clínica individual',
        D: 'Confundir el cuestionario CEAL-SM/SUSESO con una evaluación psiquiátrica individual'
      },
      correcta: 'A',
      explicacion: 'Pág. 19 (2.5, errores 1, 2 y 5): minimizar la ideación «pasiva» atribuyéndola al cansancio del turno, confiar en «niega plan» sin verificar acceso a medios laborales (altura, maquinaria, sustancias, botiquín) e ignorar intentos previos compromete gravemente el diagnóstico.'
    },

    // ===== APARTADO 3 =====
    {
      id: 'LAB-Q16',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '19-20',
      subtema: 'Modelos teóricos de riesgo psicosocial laboral',
      dificultad: 'media',
      escenario: 'Al analizar una unidad con altas exigencias productivas y escasa capacidad de decisión de los operarios, el equipo busca el modelo teórico clásico que explica ese desajuste.',
      pregunta: '¿Qué modelo teórico plantea que la combinación de alta demanda y bajo control genera strain elevado?',
      opciones: {
        A: 'El modelo Demanda-Control de Karasek',
        B: 'El modelo Esfuerzo-Recompensa de Siegrist',
        C: 'El modelo Demanda-Recursos de Bakker y Demerouti',
        D: 'El modelo de Justicia Interaccional organizacional'
      },
      correcta: 'A',
      explicacion: 'Pág. 19-20 (3.2): el modelo Demanda-Control (Karasek) sostiene que la combinación de alta demanda y bajo control genera strain elevado; Siegrist aborda esfuerzo-recompensa y Bakker y Demerouti explican el burnout por altas demandas y bajos recursos.'
    },
    {
      id: 'LAB-Q17',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '20-21',
      subtema: 'Precariedad contractual y acoso laboral',
      dificultad: 'media',
      escenario: 'Un empleador argumenta que las contrataciones a honorarios encadenadas son solo un asunto administrativo y que el hostigamiento reiterado de una jefatura es un conflicto interpersonal menor.',
      pregunta: '¿Cómo conceptualiza el manual la precariedad contractual y el acoso laboral respecto del riesgo suicida?',
      opciones: {
        A: 'Ambos son determinantes independientes que erosionan la salud mental y elevan el riesgo',
        B: 'Son variables administrativas secundarias sin relación con la conducta suicida',
        C: 'Solo generan riesgo cuando existe un diagnóstico psiquiátrico previo a la contratación',
        D: 'La Ley 20.607 restringe el acoso laboral únicamente a agresiones físicas comprobadas'
      },
      correcta: 'A',
      explicacion: 'Pág. 20-21 (3.3 y 3.4): la precariedad contractual es un factor de riesgo independiente que genera inestabilidad y barreras de acceso a salud, mientras que el acoso laboral (Ley 20.607 y Ley Karin) es un riesgo psicosocial con consecuencias clínicas graves y potencialmente fatales.'
    },
    {
      id: 'LAB-Q18',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '21',
      subtema: 'Ventana post-licencia o post-egreso laboral',
      dificultad: 'media',
      escenario: 'Un trabajador se reincorpora tras 45 días de licencia médica por un episodio depresivo, sin ajustes de carga ni contacto de seguimiento con su jefatura.',
      pregunta: '¿Qué seguimiento exige el manual durante la ventana post-licencia prolongada?',
      opciones: {
        A: 'Retorno gradual con adaptaciones, contacto en semanas 1 y 2, y evaluación a 30, 60 y 90 días',
        B: 'Reincorporación inmediata a jornada completa con evaluación única al cumplir un año',
        C: 'Suspensión de todo contacto con el supervisor durante los primeros tres meses de retorno',
        D: 'Aplicación exclusiva de una encuesta anónima de clima laboral sin seguimiento individual'
      },
      correcta: 'A',
      explicacion: 'Pág. 21 (3.6): la ventana post-licencia (>30 días) es un período crítico que requiere plan de retorno gradual, adaptaciones de puesto, carga y horario, contacto con supervisor y prevencionista en la primera y segunda semana, y evaluación de riesgo a los 30, 60 y 90 días.'
    },
    {
      id: 'LAB-Q19',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '21-22',
      subtema: 'Plan de Seguridad Laboral (Stanley & Brown)',
      dificultad: 'alta',
      escenario: 'El equipo ocupacional elabora un Plan de Seguridad Laboral adaptado de Stanley & Brown junto con un trabajador en riesgo y pregunta por su efectividad y naturaleza operativa.',
      pregunta: '¿Qué caracteriza al Plan de Seguridad Laboral y qué impacto reporta la evidencia (SPI+)?',
      opciones: {
        A: 'Documento escrito consensuado con contactos y medios asegurados; reduce 45 % conductas suicidas',
        B: 'Contrato legal de no suicidio firmado bajo sanción disciplinaria; reduce 15 % ausentismo',
        C: 'Formulario confidencial exclusivo del médico sin participación del trabajador ni supervisor',
        D: 'Protocolo aplicado únicamente tras un intento consumado dentro de la faena minera'
      },
      correcta: 'A',
      explicacion: 'Pág. 21-22 (3.7): el Plan de Seguridad Laboral no es un contrato de no suicidio, sino un documento operativo escrito en palabras del trabajador con contactos concretos y medios asegurados; el SPI+ con seguimiento telefónico reduce un 45 % las conductas suicidas a seis meses (OR 0,56) y duplica la asistencia a tratamiento (OR 2,06).'
    },
    {
      id: 'LAB-Q20',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '22',
      subtema: 'Brecha de tratamiento en población trabajadora',
      dificultad: 'media',
      escenario: 'En Chile, solo el 38,5 % de las personas con diagnóstico de trastorno mental recibe atención en salud mental, y en trabajadores existen barreras específicas de acceso.',
      pregunta: '¿Por qué el manual sostiene que la brecha de tratamiento en trabajadores es también un problema de diseño?',
      opciones: {
        A: 'Porque un servicio inaccesible en horario o distancia equivale a un servicio inexistente',
        B: 'Porque los trabajadores rechazan por principio cualquier prestación de salud ocupacional',
        C: 'Porque las mutualidades prohíben la atención ambulatoria en horarios laborales',
        D: 'Porque el 38,5 % corresponde únicamente a trabajadores del sector público central'
      },
      correcta: 'A',
      explicacion: 'Pág. 22 (3.9): la brecha de tratamiento (solo 38,5 % recibe atención; Vicente et al., 2016) no es solo de recursos sino de diseño: horarios incompatibles, falta de permisos, estigma y distancia hacen que un servicio existente resulte inaccesible y obligan a asegurar derivación efectiva.'
    },
    {
      id: 'LAB-Q21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '22',
      subtema: 'Trabajador mayor post-licencia o post-egreso',
      dificultad: 'media',
      escenario: 'Un trabajador de 63 años cercano al retiro expresa deseos de no despertar, lo que algunos compañeros interpretan como cansancio propio de su edad.',
      pregunta: '¿Cómo debe evaluarse el deseo de no despertar en un trabajador mayor según el manual?',
      opciones: {
        A: 'Como ideación suicida en un contexto de pérdida de rol, dolor y aislamiento',
        B: 'Como fatiga normativa asociada al envejecimiento y transición natural al retiro',
        C: 'Como un síntoma exclusivamente somático derivado de la polifarmacia crónica',
        D: 'Como desmotivación laboral transitoria que no requiere evaluación geriátrico-laboral'
      },
      correcta: 'A',
      explicacion: 'Pág. 22 (3.11): en el trabajador mayor, el deseo de no despertar nunca se interpreta como «cansancio propio de la edad»: se evalúa como ideación suicida en un contexto de duelo laboral (pérdida de rol/identidad), dolor, aislamiento y comorbilidad.'
    },
    {
      id: 'LAB-Q22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo laboral del riesgo suicida',
      pagina: '22-23',
      subtema: 'Articulación diagnóstica entre áreas',
      dificultad: 'alta',
      escenario: 'Un equipo intersectorial coordina el abordaje de un trabajador que reside en una comuna con alta vulnerabilidad y recibe tratamiento en COC tras una licencia por riesgo suicida.',
      pregunta: 'En la articulación entre áreas, ¿qué necesita lo laboral del ámbito clínico y del ámbito comunitario?',
      opciones: {
        A: 'Del clínico informe de aptitud/plan de retorno; del comunitario mapeo territorial y gatekeepers',
        B: 'Del clínico presupuesto municipal; del comunitario emisión de licencias médicas laborales',
        C: 'Del clínico aplicación del CEAL-SM; del comunitario fiscalización de la Ley 20.607',
        D: 'Del clínico diseño de turnos productivos; del comunitario ajuste de metas trimestrales'
      },
      correcta: 'A',
      explicacion: 'Pág. 22-23 (Cierre — Tabla de articulación): lo laboral necesita del ámbito clínico diagnóstico, tratamiento, informe de aptitud con restricciones o adaptaciones, certificado de licencia y plan de retorno gradual; y necesita de lo comunitario mapeo de riesgo territorial, organizaciones de base, espacios seguros, líderes gatekeepers, postvención comunitaria y presupuesto municipal.'
    }
  ],

  verificacion: [
    { pagina: '1', tarjetas: ['LAB-T01'] },
    { pagina: '2', tarjetas: ['LAB-T02', 'LAB-T03', 'LAB-T09'] },
    { pagina: '2-3', tarjetas: ['LAB-T03', 'LAB-T09'] },
    { pagina: '3', tarjetas: ['LAB-T04', 'LAB-T05', 'LAB-T09'] },
    { pagina: '3-4', tarjetas: ['LAB-T05', 'LAB-T10'] },
    { pagina: '4', tarjetas: ['LAB-T06', 'LAB-T07', 'LAB-T10'] },
    { pagina: '4-5', tarjetas: ['LAB-T07', 'LAB-T10'] },
    { pagina: '5', tarjetas: ['LAB-T08', 'LAB-T10'] },
    { pagina: '5-6', tarjetas: ['LAB-T09', 'LAB-T10'] },
    { pagina: '6', tarjetas: ['LAB-T10', 'LAB-T11'] },
    { pagina: '6-7', tarjetas: ['LAB-T11'] },
    { pagina: '7', tarjetas: ['LAB-T12', 'LAB-T13'] },
    { pagina: '7-8', tarjetas: ['LAB-T13'] },
    { pagina: '8', tarjetas: ['LAB-T13', 'LAB-T14'] },
    { pagina: '8-9', tarjetas: ['LAB-T14'] },
    { pagina: '9', tarjetas: ['LAB-T15', 'LAB-T16'] },
    { pagina: '9-10', tarjetas: ['LAB-T16'] },
    { pagina: '10', tarjetas: ['LAB-T17', 'LAB-T18'] },
    { pagina: '10-12', tarjetas: ['LAB-T18'] },
    { pagina: '12-13', tarjetas: ['LAB-T19'] },
    { pagina: '13-14', tarjetas: ['LAB-T20'] },
    { pagina: '14-16', tarjetas: ['LAB-T21'] },
    { pagina: '16-17', tarjetas: ['LAB-T22'] },
    { pagina: '17-18', tarjetas: ['LAB-T23'] },
    { pagina: '18', tarjetas: ['LAB-T24', 'LAB-T25'] },
    { pagina: '18-19', tarjetas: ['LAB-T25'] },
    { pagina: '19', tarjetas: ['LAB-T26', 'LAB-T27'] },
    { pagina: '19-20', tarjetas: ['LAB-T27'] },
    { pagina: '20-21', tarjetas: ['LAB-T28'] },
    { pagina: '21', tarjetas: ['LAB-T29', 'LAB-T30'] },
    { pagina: '21-22', tarjetas: ['LAB-T30'] },
    { pagina: '22', tarjetas: ['LAB-T31', 'LAB-T32', 'LAB-T33'] },
    { pagina: '22-23', tarjetas: ['LAB-T33'] }
  ]
};
