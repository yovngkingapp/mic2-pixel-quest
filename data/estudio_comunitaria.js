// data/estudio_comunitaria.js
// Material de estudio guiado — Área Comunitaria (MIC-II)
// Fuente: ME_MIC-2_Comunitaria.pdf / comunitaria.md
// Estructura compatible con app.js → loadStudyArea('comunitaria')

export const estudioComunitaria = {
  titulo: 'Material de Estudio — Diagnóstico de Riesgo Suicida en el Ámbito Comunitario',
  area: 'comunitaria',
  fuente: 'ME_MIC-2_Comunitaria.pdf',
  tarjetas: [
    {
      id: 'COM-T01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: 'Portada y temática general',
      pagina: '1',
      contenido: `UNIVERSIDAD DE TALCA — Facultad de Psicología | Escuela de Psicología
Módulo de Integración de Competencias II (MIC II) — Cohorte 2027
Material de estudio: DIAGNÓSTICO — ÁREA COMUNITARIA
Temática general: «¿Qué nos dice el suicidio sobre cómo vivimos?»
Enfoque: Determinantes territoriales, desigualdades, estigma y recursos locales.
Contenido: base epidemiológica, datos clave y protocolo de diagnóstico comunitario en nueve pasos; cuatro viñetas comunitarias; guía metodológica territorial; marco conceptual comunitario en 14 ejes, modelo DAS, método Hanlon y articulación entre áreas.
Uso exclusivamente académico.`
    },
    {
      id: 'COM-T02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Contextualización mundial y Américas',
      pagina: '2',
      contenido: `• Más de 720.000 personas mueren por suicidio cada año; tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
• Fenómeno multicausal: convergen dimensiones biológicas, psicológicas, sociales y culturales.
• Durkheim (1897): el debilitamiento de los lazos de integración y regulación social incide en su ocurrencia.
• Joiner (2005): lo explica a partir de la pertenencia frustrada y la percepción de ser una carga para otros.
• Las Américas son la única región de la OMS donde la mortalidad por suicidio ha registrado un incremento sostenido desde el año 2000.
• En 2021, más de 18.000 personas de entre 10 y 24 años murieron por suicidio en la región.
• La tasa en ese grupo etario subió un 38 % en poco más de dos décadas, frente a un aumento del 17 % en la población general.
• El incremento fue más rápido entre las niñas y en el grupo de 10 a 14 años (OPS, 2026).
• Factores asociados: consumo de sustancias, exposición excesiva a entornos digitales, ciberacoso, presión social y fácil acceso a medios letales.`
    },
    {
      id: 'COM-T03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Chile: tasas, demanda asistencial y determinantes',
      pagina: '2',
      contenido: `• En Chile, las tasas de suicidio se sitúan en torno a 11 por cada 100.000 habitantes, en línea con el promedio de la OCDE (OECD, 2025).
• El fenómeno continúa afectando de manera significativa a hombres adultos y personas mayores.
• En la red del Servicio de Salud Metropolitano Sur Oriente, durante 2025 se registraron 3.629 atenciones de urgencia por ideación o conducta suicida (un 29,3 % más que en 2024), junto con 108 suicidios (SSMSO, 2025).
• La demanda asistencial por suicidalidad crece incluso cuando la mortalidad se mantiene o desciende.
• En el ámbito comunitario, el aislamiento, la pobreza, la ruralidad, las violencias y el estigma dificultan la búsqueda de ayuda y sostienen el silencio en familias y territorios.`
    },
    {
      id: 'COM-T04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Ruralidad: riesgo relativo y diferencias por sexo',
      pagina: '2',
      contenido: `• La evidencia internacional indica que vivir en zonas rurales se asocia a un riesgo de muerte por suicidio 1,22 veces mayor que en zonas urbanas (Barry et al., 2020).
• La diferencia se concentra en los hombres (RR 1,41) y no se observa en los intentos de suicidio.
• Explicaciones propuestas: aislamiento físico y social, acceso más fácil a medios letales, estigma hacia los problemas de salud mental y menor oferta de servicios especializados (Casant & Helbich, 2022).
• En Chile, las tasas más altas de suicidio en adolescentes y jóvenes se han registrado históricamente en regiones australes de baja densidad poblacional: Aysén, Los Lagos, Magallanes y Los Ríos (Araneda et al., 2021).
• Esta desigualdad territorial no es anecdótica: expresa acumulación de desventajas estructurales en el acceso a apoyo y atención.`
    },
    {
      id: 'COM-T05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Determinantes sociales: CASEN 2024 y SENDA',
      pagina: '2-3',
      contenido: `• Pobreza por ingresos en Chile disminuyó a 17,3 % en 2024; pobreza extrema se ubicó en 6,9 % (CASEN 2024).
• La desigualdad de ingresos persiste (Gini 0,46) y la pobreza multidimensional alcanzó 17,7 %, incluyendo conectividad digital y necesidades de cuidado (CASEN 2024).
• Consumo: el 34,6 % de la población declaró haber consumido alcohol en el último mes en 2024, el nivel más bajo desde 1994 (SENDA, 2025).
• El 47,2 % de quienes consumieron reportó un episodio de embriaguez en el último mes.
• El consumo problemático incrementa de manera consistente el riesgo suicida: entre personas con dependencia, el riesgo de suicidio alcanza un 32,1 %, frente a un 19,2 % en quienes no presentan dependencia (SENDA).`
    },
    {
      id: 'COM-T06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Estrategia Nacional para la Prevención del Suicidio 2025–2034',
      pagina: '3',
      contenido: `• Organiza la respuesta del sistema en tres pilares: gobernanza y coordinación intersectorial; toma de decisiones informada por la evidencia; equidad e inclusión.
• Seis componentes de intervención: prevención comunitaria, reducción de medios, comunicación segura, sistema de ayuda en crisis, continuidad de cuidados y postvención.
• Prevención comunitaria: estrategias de sensibilización, información y formación para la prevención del suicidio, implementadas a través de organizaciones comunitarias y municipios, entre otros actores.
• Reducción de medios: regular, prohibir o dificultar el acceso a elementos y entornos comúnmente utilizados para el suicidio; incluye mapeo de medios letales y puntos críticos a nivel regional, instalación de barreras físicas en puntos de atracción y difusión de canales de ayuda en crisis (MINSAL, 2025).
• La estrategia incorpora el rol de gestor de prevención del suicidio en cada Servicio de Salud y la formación de gatekeepers: personas de la comunidad —profesores, funcionarios públicos, líderes comunitarios— capacitadas para actuar como puente entre las comunidades y los servicios de salud.
• Entre 2024 y 2026, más de 3.200 personas fueron capacitadas en 13 regiones del país (MINSAL, 2026).`
    },
    {
      id: 'COM-T07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.2 Datos clave 1–5',
      pagina: '2-3',
      contenido: `Dato 1. A nivel mundial, más de 720.000 personas mueren por suicidio cada año; es la tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
Dato 2. En las Américas, más de 18.000 personas de 10 a 24 años murieron por suicidio en 2021; la tasa en ese grupo subió 38 % en dos décadas, con incremento más rápido entre niñas y en el grupo de 10 a 14 años (OPS, 2026).
Dato 3. En Chile, la tasa de suicidio se sitúa en torno a 11 por 100.000 habitantes, en línea con el promedio de la OCDE (OECD, 2025).
Dato 4. La ruralidad se asocia a un riesgo de muerte por suicidio 1,22 veces mayor que la urbanidad; en hombres el riesgo relativo es 1,41, y en mujeres no hay diferencia significativa. No hay asociación entre ruralidad e intentos (Barry et al., 2020).
Dato 5. En Chile, las tasas más altas de suicidio en adolescentes y jóvenes se registran en Aysén, Los Lagos, Magallanes y Los Ríos (Araneda et al., 2021).`
    },
    {
      id: 'COM-T08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.2 Datos clave 6–10',
      pagina: '3',
      contenido: `Dato 6. La pobreza por ingresos en Chile bajó a 17,3 % en 2024 y la pobreza extrema a 6,9 %, pero la desigualdad persiste (Gini 0,46) y la pobreza multidimensional alcanzó 17,7 % (CASEN 2024).
Dato 7. El 34,6 % de la población chilena consumió alcohol en el último mes en 2024, el nivel más bajo desde 1994, pero el 47,2 % de quienes consumieron reportó un episodio de embriaguez (SENDA, 2025).
Dato 8. Entre personas con dependencia de drogas o alcohol, el riesgo de suicidio alcanza 32,1 %, frente a 19,2 % en quienes no tienen dependencia (SENDA).
Dato 9. Más de la mitad de los docentes chilenos presenta signos de malestar emocional y agotamiento psicológico; cuatro de cada diez ha experimentado agresiones verbales o físicas (CILED-UDD, 2025).
Dato 10. Los trastornos mentales concentraron aproximadamente el 31 % de las licencias médicas en Chile durante 2025 (SUSESO, 2026).`
    },
    {
      id: 'COM-T09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.2 Datos clave 11–15',
      pagina: '3',
      contenido: `Dato 11. La Estrategia Nacional de Prevención del Suicidio 2025–2034 define la prevención comunitaria y la reducción de medios como componentes de intervención, e incorpora el rol de gestor de prevención del suicidio en cada Servicio de Salud (MINSAL, 2025).
Dato 12. El modelo DAS —Detectar, Acompañar, Derivar— es la metodología nacional de formación de gatekeepers; el gatekeeper no diagnostica ni trata: detecta señales, brinda un primer apoyo y facilita la derivación oportuna (MINSAL; UDLA, 2026).
Dato 13. Más de 3.200 personas han sido capacitadas como gatekeepers en 13 regiones de Chile, incluyendo profesores, funcionarios públicos y líderes comunitarios (MINSAL, 2026).
Dato 14. La C-SSRS es un instrumento de fácil administración (aproximadamente 5 minutos) que permite la evaluación de severidad suicida en contextos comunitarios —laborales, escolares, familiares— y en equipos de salud (MINSAL).
Dato 15. El método Hanlon se utiliza en Chile para priorizar problemas de salud comunitaria, analizando criterios de magnitud, gravedad, eficacia de la intervención y viabilidad de implementación (DCS Los Ángeles, 2025; MINSAL).`
    },
    {
      id: 'COM-T10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.3 Protocolo de diagnóstico comunitario — Pasos 1 a 3',
      pagina: '4',
      contenido: `El diagnóstico comunitario responde cuatro preguntas: ¿qué está pasando en este territorio?, ¿por qué está pasando?, ¿qué recursos existen para responder?, ¿qué debe hacerse primero?
Paso 1. Delimitar el territorio y el problema: unidad de análisis (comuna, sector, barrio, escuela, comunidad rural) y evento o dato que motivó la convocatoria.
Paso 2. Revisar los datos disponibles: defunciones por suicidio (DEIS, Seremi de Salud), atenciones de urgencia por ideación o conducta suicida (CESFAM, hospital), derivaciones a salud mental, licencias médicas (SUSESO), registros de Carabineros (violencia, armas), registros SAG (plaguicidas), pobreza y vulnerabilidad (CASEN), consumo (SENDA). Los registros administrativos no capturan los intentos que no llegan al sistema ni la desesperanza no verbalizada.
Paso 3. Salir al territorio y escuchar a la comunidad: paseo por el barrio y observación participante; entrevistas a informantes clave (dirigentes vecinales, líderes religiosos, docentes rurales, carabineros de puesto, agentes comunitarios, líderes indígenas, dirigentes gremiales); grupos focales con jóvenes, madres, personas mayores, trabajadores; mapeo participativo de activos y riesgos. La prevención comunitaria debe ser territorialmente pertinente y culturalmente sensible.`
    },
    {
      id: 'COM-T11',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.3 Protocolo de diagnóstico comunitario — Pasos 4 a 6',
      pagina: '4-5',
      contenido: `Paso 4. Caracterizar factores de riesgo y recursos del territorio en cinco dimensiones: territorial (ruralidad, distancia, conectividad, medios letales), sociodemográfica (pobreza, desempleo, composición familiar, población indígena), de salud mental (tasas, cobertura, listas de espera), psicosocial (estigma, cohesión, violencia, capital social) y de capacidades (organizaciones activas, líderes, presupuesto municipal, protocolos vigentes).
Paso 5. Aplicar instrumentos de tamizaje cuando corresponda: en contextos comunitarios, la C-SSRS evalúa severidad suicida en aproximadamente 5 minutos; no es diagnóstico, es ordenador de la entrevista y disparador de derivación. Ante señales de alerta (verbalización de deseo de morir, desesperanza, sentirse carga, aislamiento abrupto, autolesiones, consumo creciente), pregunte directamente. Un tamizaje sin ruta de derivación es una intervención fallida.
Paso 6. Priorizar los problemas con un método explícito: método Hanlon, que combina magnitud (cuántas personas afecta), gravedad (cuánto daño produce), eficacia de la intervención (qué tanto puede reducirse el problema) y viabilidad de implementación. En suicidio, considerar mortalidad, carga de intentos, concentración territorial y medios letales modificables (DCS Los Ángeles, 2025; MINSAL).`
    },
    {
      id: 'COM-T12',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.3 Protocolo de diagnóstico comunitario — Pasos 7 a 9',
      pagina: '5',
      contenido: `Paso 7. Formular nivel de riesgo comunitario e hipótesis diagnóstica:
• Alto por ruralidad, medios letales y brecha de servicios.
• Alto por acumulación de determinantes sociales (pobreza, desempleo, consumo, estigma, barreras de acceso).
• Crítico por desigualdad territorial histórica (región con tasas dos o tres veces el promedio, pueblos originarios con pérdida cultural, oferta de servicios mínima).
• Moderado-alto por estigma y silencio comunitario.
La hipótesis diagnóstica debe nombrar el territorio, el grupo afectado, los determinantes centrales y los recursos movilizables.
Paso 8. Traducir el diagnóstico en una teoría de cambio y en acciones priorizadas: para cada problema, definir qué cambia si la acción funciona, quién es responsable, con qué recursos y cómo se medirá. Líneas concretas: protocolos de detección en CESFAM, capacitar gatekeepers en modelo DAS, mapear y restringir medios letales, activar línea *4141, crear grupos de postvención, formalizar coordinación con la red de salud.
Paso 9. Documentar, reevaluar y ajustar: se documenta en el plan comunal de salud mental, PLADECO o informe de diagnóstico participativo, con línea base, indicadores y responsables. Se reevalúa anualmente o ante cambios del contexto (cierre de fuente laboral, crisis económica sectorial, aumento de intentos, llegada de nuevos servicios).`
    },
    {
      id: 'COM-T13',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.4 Diccionario operacional comunitario — Ruralidad, desigualdad, estigma y medios',
      pagina: '5-6',
      contenido: `Ruralidad: residencia en áreas de baja densidad poblacional asociada a mayor riesgo de muerte por suicidio (RR 1,22; RR 1,41 en hombres), mediada por aislamiento, acceso a medios letales, estigma y menor oferta de servicios. Si aparece: no tratarla como «falta de acceso» genérica; desagregar efecto por sexo, identificar medios letales locales y evaluar distancia real a especialistas.
Desigualdad territorial: diferencias sistemáticas e injustas en tasas de suicidio, acceso y determinantes entre territorios. Si aparece: evitar promedios regionales que oculten bolsas de alto riesgo; desagregar por comuna, sector y grupo etario; cruzar tasas con pobreza, ruralidad y distancia a servicios.
Estigma comunitario: norma social compartida que desvaloriza a quien presenta ideación o intento, culpa a la víctima o familia y genera silencio. Si aparece en frases como «era cuestión de tiempo» o «qué dirán los vecinos»: el riesgo es moderado-alto; toda intervención debe incluir componente explícito de reducción del estigma y comunicación responsable.
Acceso a medios letales: disponibilidad física y cultural de métodos de alta letalidad en domicilios y espacios públicos. Si aparece: la restricción de medios es la intervención comunitaria con mayor evidencia; mapear armas, plaguicidas, alturas y puntos críticos; coordinar retiro voluntario, sustitución o barreras físicas.`
    },
    {
      id: 'COM-T14',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.4 Diccionario operacional comunitario — Brecha, capital social, postvención, gatekeeper y Hanlon',
      pagina: '6',
      contenido: `Brecha de servicios: diferencia entre necesidad y oferta real (cobertura, oportunidad, pertinencia cultural). Si aparece: medirla en horas de viaje, meses de espera y puertas que no se abren; no confundir «existe el servicio» con «el servicio es accesible».
Capital social: redes de confianza, reciprocidad y participación que facilitan detección temprana, apoyo mutuo y derivación. Si aparece: identificar organizaciones, líderes y espacios de encuentro; no reemplaza a los servicios, pero crea las condiciones para que los servicios lleguen.
Postvención comunitaria: acciones coordinadas tras un suicidio en el territorio: apoyo a familia y contactos, contención del contagio, comunicación responsable, evaluación de riesgo en pares. Si aparece un suicidio: activar postvención en 24 horas; el duelo no atendido y el contagio elevan el riesgo en contactos cercanos.
Gatekeeper: persona de la comunidad —docente, dirigente, líder religioso, agente comunitario— capacitada en modelo DAS para detectar señales, brindar primer apoyo y facilitar derivación. Si aparece: integrarlo al diagnóstico como recurso, no como espectador; es el eslabón que conecta la comunidad con la red.
Método Hanlon: herramienta de priorización que combina magnitud, gravedad, eficacia y viabilidad. Si aparece: usarla para ordenar los problemas del diagnóstico y justificar por qué se interviene primero en suicidio y no en otro problema de salud comunitaria.`
    },
    {
      id: 'COM-T15',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.5 Interpretación de instrumentos en contexto comunitario',
      pagina: '6-7',
      contenido: `C-SSRS (Columbia-Suicide Severity Rating Scale): instrumento de fácil administración (aproximadamente 5 minutos) que permite evaluar la severidad suicida en contextos comunitarios —laborales, escolares, familiares— y en equipos de salud. Pregunta gradual: 1) deseo de estar muerto o no despertar; 2) pensamientos activos no específicos de suicidarse; 3) ideación activa con cualquier método, sin plan ni intención; 4) ideación activa con cierta intención de actuar, sin plan específico; 5) ideación activa con plan específico e intención; 6) conducta suicida. No es un diagnóstico: es un ordenador de la entrevista y un disparador de decisiones. Un tamizaje positivo en contexto comunitario exige una ruta de derivación definida; sin esa ruta, el tamizaje no reduce el riesgo.
PHQ-9 (ítem 9): pregunta por pensamientos de muerte o autolesión. Un ítem 9 positivo no es diagnóstico de riesgo: es una señal para preguntar directamente y aplicar el C-SSRS. En atención primaria, el PHQ-9 se utiliza como tamizaje de depresión; en contexto comunitario, su valor está en abrir la conversación, no en cerrarla.
Escalas de desesperanza y depresión (BHS, BDI-II): aportan dimensión y gravedad, pero no reemplazan la entrevista ni la lectura del territorio.
Regla transversal: ninguna escala decide por el equipo. La escala ordena la pregunta; la decisión se toma con la observación del territorio, los informantes clave, los datos epidemiológicos y los recursos disponibles.`
    },
    {
      id: 'COM-T16',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta comunitaria 1 — Comuna rural austral: aislamiento, medios letales y brecha de servicios',
      pagina: '7-9',
      contenido: `VIN-COM-001 (viñeta ficticia). Comuna rural de Los Lagos, 8.000 habitantes, 40 % rural dispersa. Convocados por aumento de muertes en hombres de 40 a 60 años (tres fallecimientos en seis meses). Dirigentes y líderes evangélicos reportan muertes en agricultores o temporeros sin contrato estable, con acceso a armas de caza inscritas y plaguicidas de uso agrícola en domicilios. No hay psicólogo ni psiquiatra en la comuna; derivación al hospital base implica tres horas de viaje en bus con salidas limitadas. Familias refieren «vergüenza» y «qué dirán los vecinos», evitan comentar las muertes y no asisten a grupos de duelo. CESFAM sin protocolo de detección de riesgo suicida; médico general atiende 40 pacientes al día sin tiempo para tamizaje sistemático. Escuela rural informa ausentismo progresivo y bajo rendimiento en hijos de fallecidos; docentes sin formación en contención. Municipio sin presupuesto asignado a salud mental comunitaria; plan comunal existe en papel desde 2019 sin financiamiento. Líderes mapuche-huilliche de sectores aledaños manifiestan «pérdida de territorio y cultura».
Factores protectores: red de juntas de vecinos activa que convoca y denuncia; equipo territorial municipal dispuesto a capacitarse; escuela rural como punto de contacto con familias afectadas; líderes locales que solicitan ayuda externa; iglesia evangélica ofrece espacio de escucha y contención; carabineros de puesto colaboran en derivación; líderes mapuche-huilliche piden «sanación comunitaria» y participación.
Hipótesis: riesgo comunitario alto por convergencia de ruralidad, acceso a medios letales, estigma y ausencia de servicios. La ruralidad se asocia a riesgo de muerte 1,22 veces mayor, con efecto en hombres (RR 1,41) (Barry et al., 2020). La brecha de servicios implica que los casos se detectan post-mortem; Los Lagos está entre las regiones de mayor tasa histórica en jóvenes (Araneda et al., 2021).
Resolución modelo: delimitar territorio y problema; revisar datos (tres muertes en seis meses, sin registro de intentos, CESFAM sin protocolo); escuchar comunidad (silencio, vergüenza, pérdida territorial); caracterizar factores y recursos; aplicar C-SSRS una vez instalado protocolo con ruta de telemedicina; priorizar con Hanlon (suicidio en hombres rurales de mediana edad: magnitud, gravedad, restricción de medios); nivel alto; acciones: protocolo de detección en CESFAM, capacitar gatekeepers en modelo DAS, mapear y restringir plaguicidas y armas, activar *4141 y telemedicina, crear grupo de postvención con iglesia y escuela; documentar y reevaluar número de tamizados y derivaciones efectivas.`
    },
    {
      id: 'COM-T17',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta comunitaria 2 — Barrio periférico urbano: pobreza, consumo y brecha de acceso',
      pagina: '9-11',
      contenido: `VIN-COM-002 (viñeta ficticia). Barrio periférico urbano (15.000 habitantes), alta vulnerabilidad social, 30 % hogares monoparentales, 40 % jefas de hogar sin cotizaciones previsionales. Asamblea de vecinos tras tres fallecimientos de jóvenes en ocho meses. Madres jefas de hogar denuncian suicidios de varones de 18 a 24 años, desempleados o en trabajos informales, con consumo problemático de alcohol y pasta base. Barrio sin centro comunitario ni espacios recreativos seguros; cancha de fútbol en mal estado, sin iluminación, usada para microtráfico nocturno. Estigma explícito: «esos chicos se drogaban, era cuestión de tiempo». CESFAM más cercano a 45 minutos en micro; horarios incompatibles con turnos laborales de madres. Líderes piden «algo concreto, no más talleres». Municipio ofrece «talleres de autocuidado» mensuales de dos horas; asistencia promedio de cuatro personas. Escuela básica reporta deserción de 15 % y ausentismo crónico de 30 % en 7° y 8° básico; una psicóloga para 800 estudiantes. Jóvenes en focus group: «no hay nada para hacer, nadie nos escucha, la única salida es irse o...».
Factores protectores: organización vecinal activa que denuncia y convoca; madres jefas de hogar como referentes de cuidado y contención; iglesias que ofrecen apoyo espiritual y espacio físico; programa municipal de prevención en diseño; carabineros sectoriales colaboran en derivación; psicóloga escolar; jóvenes que participan y expresan necesidades.
Hipótesis: riesgo comunitario alto por acumulación de determinantes sociales: pobreza, desempleo, consumo problemático, estigma y barreras de acceso. Entre personas con dependencia el riesgo alcanza 32,1 %, frente a 19,2 % sin dependencia (SENDA). El estigma impide la búsqueda de ayuda; la desigualdad en el acceso agrava la vulnerabilidad.
Resolución modelo: delimitar territorio y problema; revisar datos (tres fallecimientos en ocho meses, deserción 15 %, ausentismo 30 %, una psicóloga para 800 estudiantes); escuchar comunidad (madres denuncian, jóvenes sin espacios, vecinos reproducen estigma); caracterizar factores y recursos; C-SSRS en CESFAM y escuela con ruta de derivación; priorizar con Hanlon (suicidio juvenil asociado a consumo); nivel alto; acciones: abrir centro comunitario con horario extendido, articular iglesias con CESFAM, capacitar dirigentes y madres en modelo DAS, instaurar tamizaje en CESFAM y escuela, mapear acceso a medios letales; reevaluar jóvenes contactados y derivaciones a tratamiento por consumo en seis meses.`
    },
    {
      id: 'COM-T18',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta comunitaria 3 — Comuna austral: desigualdad territorial, pueblos originarios y brecha extrema',
      pagina: '11-13',
      contenido: `VIN-COM-003 (viñeta ficticia). Municipio de comuna austral (Aysén), 95 % territorio rural, 25.000 habitantes, tasa de suicidio históricamente 2,3 veces el promedio nacional, 40 % población mapuche-huilliche. Mesa intersectorial (salud, educación, desarrollo social, carabineros, CONADI, líderes mapuche-huilliche, pescadores artesanales): últimos cinco años, 18 suicidios, 72 % en hombres, 44 % entre 20 y 44 años, 61 % en zonas rurales dispersas; 89 % de fallecidos tenía acceso a un medio letal en domicilio o lugar de trabajo. Pueblos originarios reportan «pérdida de territorio, cultura y lengua»; exigen «sanación comunitaria, no solo clínica». Solo un psiquiatra para toda la región con visita mensual de cuatro horas; dos psicólogos en hospital base; lista de espera de seis meses. Plan comunal de salud mental existe en papel desde 2019, sin presupuesto ni equipo dedicado. Conectividad: 60 % caminos de ripio, cortes frecuentes en invierno; telemedicina limitada. Pescadores artesanales reportan caída de 60 % en captura, endeudamiento masivo y ausencia de seguro de desempleo sectorial. Escuelas rurales multigrado sin psicólogo ni asistente social; deserción secundaria de 12 %. Municipio con déficit presupuestario crónico, sin equipo técnico para formulación de proyectos.
Factores protectores: mesa intersectorial funcionando con participación real de pueblos originarios; diagnóstico territorial con datos locales; voluntad política municipal expresada en actas; red de organizaciones sociales existente; líderes mapuche que exigen participación en el diseño; carabineros rurales colaboran; organizaciones de pescadores articulan demandas.
Hipótesis: riesgo comunitario crítico por región austral con tasas máximas nacionales, ruralidad extrema, métodos letales y brecha de servicios (Araneda et al., 2021). La pérdida de territorio, cultura y lengua es determinante cultural no capturado por modelos estándar. Un psiquiatra para toda la región imposibilita atención oportuna.
Resolución modelo: delimitar; datos (18 suicidios en cinco años, 72 % hombres, 61 % rural dispersa, 89 % con medio letal, un psiquiatra regional, espera seis meses); escuchar (pérdida territorial y cultural, crisis pesquera); caracterizar; C-SSRS en espacios comunitarios y CESFAM con telemedicina; priorizar con Hanlon (suicidio en hombres jóvenes rurales); nivel crítico; acciones: co-diseñar con pueblos originarios plan culturalmente pertinente, asegurar presupuesto, implementar telemedicina, mapear y restringir medios letales; reevaluar comunidades con plan co-diseñado y derivaciones efectivas.`
    },
    {
      id: 'COM-T19',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta comunitaria 4 — Escuela como nodo comunitario: docentes, estudiantes y protocolo 24h',
      pagina: '13-15',
      contenido: `VIN-COM-004 (viñeta ficticia). Liceo municipal en Región Metropolitana, 1.200 estudiantes, 80 docentes, 75 % vulnerabilidad (SEP), protocolo 24h MINSAL/MINEDUC activado tras intento de estudiante de 16 años. Estudiante con ideación activa tras ciberacoso grupal en redes sociales durante seis semanas, exclusión de pares, presión académica por PAES, madre con depresión no tratada, padre ausente. Profesora jefa detectó aislamiento progresivo, descenso del rendimiento y ausencia a talleres. Estudiante: «nadie me entiende, mis papás no tienen tiempo, en el colegio nadie me ve». Psicóloga escolar (una para 1.200 estudiantes) realizó primera contención; derivación a COSAM activada, primera cita en tres semanas. Docentes: «no sabemos qué hacer, nos da miedo decir algo malo, no tenemos herramientas». Centro de estudiantes organizó vigilancia entre pares; centro de padres exige «más psicólogos, no charlas». Protocolo 24h activado pero sin coordinación clínica efectiva. Líderes estudiantiles: «queremos que nos escuchen, no que nos den charlas».
Factores protectores: centro de estudiantes activo; profesora jefa con vínculo significativo; centro de padres movilizado; psicóloga escolar realizó primera contención; protocolo 24h activado; líderes estudiantiles piden participación real; red de pares como vigilancia.
Hipótesis: riesgo comunitario alto en entorno escolar por ciberacoso, exclusión, presión académica, brecha psicosocial y gap de derivación a COSAM. La tasa de suicidio en adolescentes de 14 a 17 años aumentó un 44 % en Chile entre 2021 y 2022 (Centro de Justicia Educacional UC, 2025). El protocolo 24h existe, pero sin coordinación clínica efectiva ni capacidad de respuesta del COSAM la derivación es un trámite sin continuidad.
Resolución modelo: delimitar; datos (intento de estudiante de 16 años, una psicóloga para 1.200 estudiantes, espera COSAM de tres semanas); escuchar (estudiante «nadie me ve», docentes sin herramientas, centro de estudiantes pide participación, centro de padres exige más psicólogos); caracterizar; C-SSRS y PHQ-9 ítem 9 en espacio escolar; priorizar con Hanlon (riesgo escolar: magnitud 1.200 estudiantes, gravedad, viabilidad formativa); nivel alto; acciones: formalizar coordinación COSAM-escuela con responsable y plazo, capacitar docentes en modelo DAS, retirar o asegurar medios en domicilio, activar Plan de Seguridad con madre y centro de estudiantes, asegurar contención post-evento; reevaluar tiempo real de derivación efectiva y docentes capacitados en tres meses.`
    },
    {
      id: 'COM-T20',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.1 Qué observar sistemáticamente en el territorio y la comunidad',
      pagina: '15-16',
      contenido: `El diagnóstico comunitario articula la observación sistemática del territorio con la reconstrucción de la vida colectiva de la comunidad.
• Indicadores territoriales: densidad poblacional, ruralidad y urbanidad, distancia y tiempo real de acceso a servicios de salud mental, disponibilidad de medios letales (armas, plaguicidas, infraestructura de riesgo), infraestructura comunitaria (centros, espacios recreativos, iluminación), conectividad vial y digital.
• Indicadores sociodemográficos: pobreza por ingresos y multidimensional, desempleo, informalidad, migración, hogares monoparentales, población indígena, envejecimiento, índice de vulnerabilidad social.
• Indicadores de salud mental comunitaria: tasas de suicidio e intentos por sexo, edad, sector y etnia en los últimos cinco años, prevalencia de consumo problemático, cobertura real de atención, listas de espera, existencia y financiamiento de protocolos locales.
• Indicadores psicosociales: nivel de estigma (encuestas de percepción validadas), cohesión social y capital social (redes vecinales, participación, confianza, reciprocidad), violencia interpersonal e intrafamiliar.
• Recursos y capacidades: organizaciones de base activas, líderes naturales identificados y legitimados, espacios de encuentro seguros y accesibles, composición y ratio de equipos territoriales, presupuesto municipal asignado y ejecutado en salud mental, planes comunales vigentes y financiados.
Principio metodológico central: el diagnóstico comunitario no se construye solo con datos administrativos. Los registros de defunción y atenciones de urgencia son necesarios pero insuficientes: no capturan intentos no fatales que no llegan al sistema, ni la desesperanza no verbalizada, ni los recursos que la comunidad ya posee. Debe combinar datos secundarios (DEIS, CASEN, SENDA, SUSESO, registros locales) con datos primarios producidos mediante metodologías participativas: entrevistas a informantes clave, grupos focales, mapeo comunitario de activos y riesgos, observación directa y, cuando corresponda, C-SSRS. La Estrategia Nacional 2025–2034 subraya que la prevención comunitaria debe ser territorialmente pertinente y culturalmente sensible, con involucramiento de organizaciones locales, líderes comunitarios y ciudadanía (MINSAL, 2025).`
    },
    {
      id: 'COM-T21',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.2 Información que falta y habría que pedir: lista de chequeo mínima comunitaria',
      pagina: '16-17',
      contenido: `Todo diagnóstico comunitario debe cerrar siete áreas de información:
1) Datos epidemiológicos locales: registro comunal de suicidios e intentos en últimos cinco años, desagregado por sexo, edad, sector, método y etnia; ¿se comparte con el equipo territorial en tiempo real?
2) Mapeo de medios letales: censo de armas inscritas; uso de plaguicidas de alta toxicidad (registro SAG); lugares de alto riesgo identificados (puentes, alturas, vías férreas).
3) Capacidad de respuesta real: horarios y cobertura efectiva de salud mental en CESFAM y hospital; tiempos de espera reales; protocolo de derivación urgente bidireccional.
4) Estigma y percepciones: encuestas de percepción comunitaria sobre salud mental y suicidio con instrumento validado; narrativas locales que dificulten la búsqueda de ayuda.
5) Recursos comunitarios mapeados: inventario actualizado de organizaciones de base, líderes, espacios seguros y grupos de pares; presupuesto municipal específico para prevención (asignado, ejecutado, rendido).
6) Enfoque diferencial: datos desagregados para pueblos originarios, migrantes, diversidad sexual y población en situación de calle.
7) Postvención: protocolo de actuación comunitaria tras un suicidio (activación en 24 horas, apoyo a la familia, contención del contagio, comunicación responsable, evaluación de riesgo en contactos).
Regla operativa: si alguna de estas siete áreas no está documentada, el diagnóstico comunitario es incompleto. No debe cerrarse el proceso sin una fuente de información que la complete. La ausencia de dato no es un vacío neutro: es un hallazgo diagnóstico que indica debilidad del sistema de vigilancia o de articulación local.`
    },
    {
      id: 'COM-T22',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.3 Formulación diferencial del riesgo comunitario: criterios por nivel',
      pagina: '17-18',
      contenido: `La formulación comunitaria integra los hallazgos en hipótesis jerarquizadas por nivel de riesgo del territorio:
• Riesgo por ruralidad y acceso a medios letales (zona rural dispersa, armas o plaguicidas en domicilios, distancia mayor de dos horas a especialista, hombres de mediana edad): alto (Barry et al., 2020: RR 1,22; RR 1,41 en hombres).
• Riesgo por acumulación de determinantes sociales (pobreza, desempleo juvenil, consumo problemático, estigma, barreras de acceso, ausencia de espacios seguros): alto (Casant & Helbich, 2022).
• Riesgo por desigualdad territorial histórica (región con tasas dos o tres veces el promedio nacional, pueblos originarios con pérdida cultural, oferta de servicios mínima): crítico (Araneda et al., 2021).
• Riesgo por estigma y silencio comunitario (narrativas de culpa o vergüenza, familias que ocultan antecedentes, líderes que minimizan, ausencia de conversación pública): moderado-alto; el estigma es norma comunitaria que inhibe la búsqueda de ayuda.
• Capacidad protectora instalada (mesa intersectorial activa, organizaciones de base, diagnóstico con datos, voluntad política, presupuesto asignado y ejecutado): factor protector que reduce el riesgo, pero solo si se traduce en acciones concretas y sostenidas.
Reglas «si ocurre X, entonces Y»:
Si una comuna no tiene registro desagregado de intentos no fatales, entonces el diagnóstico está ciego a la mayor parte del fenómeno y debe instalarse un sistema de vigilancia local antes de diseñar intervenciones.
Si hay ruralidad con acceso a plaguicidas o armas y no hay servicios de salud mental locales, entonces el riesgo es alto y la restricción de medios y la telemedicina son prioritarias.
Si el estigma local se expresa en frases como «era cuestión de tiempo» o «qué dirán los vecinos», entonces el riesgo es moderado-alto y toda intervención debe incluir un componente explícito de reducción del estigma.
Si existe mesa intersectorial pero sin presupuesto ni responsable, entonces la capacidad protectora es nominal y no reduce el riesgo real.
Si un establecimiento educacional activa el protocolo 24h pero no tiene coordinación efectiva con el centro de salud mental, entonces la derivación es un trámite sin continuidad y el riesgo persiste.
Si una comunidad tiene organizaciones de base activas y líderes legitimados, entonces existe capital social movilizable que debe integrarse al diseño y la ejecución de la prevención.`
    },
    {
      id: 'COM-T23',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.4 Instrumentos y fuentes de información para el diagnóstico comunitario',
      pagina: '18-19',
      contenido: `• Registros administrativos: defunciones (DEIS, Seremi de Salud), atenciones de urgencia (CESFAM, hospital), derivaciones a salud mental, licencias médicas (SUSESO), registros SAG (plaguicidas), registros de Carabineros (armas, procedimientos por violencia).
• Encuestas locales y nacionales: percepción de estigma (escalas validadas), capital social (CASEN comunal), necesidades de salud (PAC comunal), consumo de sustancias (SENDA).
• Mapeo participativo: talleres con la comunidad para identificar lugares de riesgo, recursos, barreras y rutas de ayuda, con metodologías de desarrollo comunitario basado en activos; paseo por el barrio y observación participante.
• Entrevistas a informantes clave: dirigentes vecinales, líderes religiosos, docentes rurales, carabineros de puesto o tenencia, agentes comunitarios de salud, líderes indígenas (lonko, werken), dirigentes gremiales de pescadores y agricultores.
• Grupos focales y consejos consultivos: Consejos Consultivos de Salud y consejos de desarrollo social como espacios institucionalizados de participación.
• Análisis geoespacial: cruce de tasas de suicidio con ruralidad, pobreza, distancia a servicios y densidad de medios letales.
• Revisión de planes: Plan Comunal de Salud, PLADECO, Estrategia Regional de Salud Mental; verificar metas, indicadores, presupuesto asignado y ejecutado.
• Instrumentos breves de tamizaje: C-SSRS en contextos comunitarios (aproximadamente 5 minutos), PHQ-9 ítem 9 como tamizaje inicial; siempre con ruta de derivación definida.
Advertencia metodológica: la mayoría de los estudios sobre ruralidad y suicidio son ecológicos y transversales; se requieren estudios de cohorte y caso-control a nivel individual en distintos contextos socioculturales para establecer relaciones causales (Casant & Helbich, 2022). El diagnóstico comunitario debe usar la evidencia disponible con humildad, sin convertir correlaciones territoriales en certezas individuales.`
    },
    {
      id: 'COM-T24',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.5 Sesgos y errores frecuentes en la lectura comunitaria',
      pagina: '19',
      contenido: `Quince errores típicos comprometen el diagnóstico comunitario:
1. Usar solo tasas nacionales o regionales sin desagregar por comuna o sector, lo que oculta bolsas de alto riesgo. Ejemplo: región con tasa promedio «normal» puede contener comuna rural con tasa tres veces superior.
2. Ignorar la ruralidad como factor independiente y atribuir todo a «falta de acceso», sin considerar aislamiento social, acceso a medios letales y cultura local.
3. Confundir intento con muerte en zonas rurales: la ruralidad aumenta muertes consumadas, no intentos (Barry et al., 2020).
4. Subestimar el estigma como barrera estructural y tratarlo como actitud individual, cuando es norma comunitaria que silencia.
5. No mapear medios letales locales: armas, plaguicidas e infraestructura de riesgo son modificables y salvan vidas (OMS, 2025).
6. Diseñar intervenciones sin participación comunitaria: talleres «paracaídas» sin anclaje en organizaciones locales fracasan.
7. No considerar determinantes culturales en pueblos originarios: pérdida territorial, idiomática y cosmológica es factor de riesgo específico.
8. Depender solo de datos de salud sin cruzar con educación (deserción), trabajo (informalidad), vivienda (hacinamiento) y justicia (violencia).
9. No tener protocolo de postvención comunitaria: tras un suicidio, contagio y duelo no atendido elevan el riesgo en contactos cercanos.
10. No mapear activos comunitarios: diagnóstico basado solo en déficit ignora recursos existentes.
11. No desagregar por etnia o pueblo originario, lo que oculta desigualdades específicas.
12. No evaluar impacto de crisis económicas sectoriales (pesca, minería, agricultura) en salud mental colectiva.
13. No considerar conectividad digital y vial como determinante de acceso: telemedicina, traslados y aislamiento dependen de ella.
14. No articular postvención comunitaria con protocolos sectoriales (salud, educación, trabajo), produciendo fragmentación asistencial.
15. No presupuestar la prevención en PLADECO o plan comunal: sin financiamiento, el plan es documento sin efecto.`
    },
    {
      id: 'COM-T25',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.1 Diagnóstico comunitario del riesgo suicida',
      pagina: '19-20',
      contenido: `Proceso sistemático de identificación, análisis y priorización de los factores territoriales, sociales, culturales y de servicios que configuran la vulnerabilidad colectiva al suicidio en un territorio definido, para orientar intervenciones intersectoriales.
No es un diagnóstico clínico agregado ni una encuesta de opinión: es una lectura del territorio que combina datos, narrativas y recursos.
Frase modelo: «El diagnóstico comunitario no pregunta cuántos casos hay, sino por qué se concentran aquí y qué recursos tiene esta comunidad para responder.»`
    },
    {
      id: 'COM-T26',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.2 Ruralidad como determinante estructural',
      pagina: '20',
      contenido: `Condición de residencia en áreas de baja densidad poblacional que se asocia a mayor riesgo de muerte por suicidio (RR 1,22 global; RR 1,41 en hombres), mediada por aislamiento físico y social, acceso a medios letales, estigma y menor oferta de servicios.
La asociación se observa en muertes consumadas, no en intentos, lo que sugiere que la ruralidad opera tanto en la letalidad del método como en la probabilidad de que una crisis se convierta en muerte.
Frase modelo: «La ruralidad no es un paisaje: es un conjunto de condiciones que hacen que una crisis tenga menos probabilidades de ser interrumpida.»`
    },
    {
      id: 'COM-T27',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.3 Desigualdad territorial en salud mental',
      pagina: '20',
      contenido: `Diferencias sistemáticas e injustas en tasas de suicidio, acceso a servicios y determinantes sociales entre territorios, que concentran riesgo en poblaciones específicas.
En Chile, las regiones australes de Aysén, Los Lagos, Magallanes y Los Ríos han presentado históricamente las tasas más altas en adolescentes y jóvenes (Araneda et al., 2021).
Frase modelo: «La desigualdad territorial no es un residuo del pasado: se reproduce en la distancia, en la espera y en la ausencia de servicios.»`
    },
    {
      id: 'COM-T28',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.4 Estigma comunitario del suicidio',
      pagina: '20',
      contenido: `Conjunto de normas sociales compartidas que desvalorizan a quien presenta ideación o conducta suicida, culpabilizan a la víctima o su familia y sostienen el silencio en la comunidad.
Cuando el estigma se expresa en frases como «era cuestión de tiempo» o «qué dirán los vecinos», funciona como barrera estructural que inhibe la búsqueda de ayuda y exige un componente explícito de reducción del estigma y comunicación responsable en toda intervención.
(Nota: el documento base se interrumpe en este punto del eje 3.4.)`
    }
  ],

  preguntas: [
    // ===== APARTADO 1 =====
    {
      id: 'COM-Q01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '2',
      subtema: 'Ruralidad: riesgo relativo global y por sexo',
      dificultad: 'media',
      escenario: 'En una comuna rural de Los Lagos, el equipo de epidemiología analiza datos de suicidio y pregunta por el riesgo relativo global asociado a ruralidad, su efecto en hombres y en intentos no fatales.',
      pregunta: '¿Qué asociación entre ruralidad, muerte por suicidio e intentos describe correctamente el manual?',
      opciones: {
        A: 'Ruralidad aumenta muerte uno coma veintidós veces global sin intentos',
        B: 'Ruralidad aumenta muerte uno coma cuarenta y uno solo mujeres',
        C: 'Ruralidad aumenta intentos uno coma veintidós veces global en mujeres',
        D: 'Ruralidad iguala muerte uno coma veintidós veces global en hombres'
      },
      correcta: 'A',
      explicacion: 'Pág. 2, Dato 4 y Barry et al. (2020): vivir en zona rural se asocia a un riesgo de muerte por suicidio 1,22 veces mayor que en zonas urbanas; el efecto se concentra en hombres (RR 1,41) y no hay asociación con intentos no fatales.'
    },
    {
      id: 'COM-Q02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '3',
      subtema: 'Regiones australes: tasas más altas en jóvenes',
      dificultad: 'media',
      escenario: 'Una mesa intersectorial de una comuna de Magallanes pregunta qué regiones concentran históricamente las tasas más altas de suicidio en adolescentes y jóvenes en Chile.',
      pregunta: '¿Qué regiones concentran históricamente las tasas más altas en adolescentes y jóvenes?',
      opciones: {
        A: 'Regiones australes Aysén Los Lagos Magallanes y Los Ríos',
        B: 'Regiones norte grandes Antofagasta Tarapacá Atacama Coquimbo y Valparaíso',
        C: 'Regiones zonas centrales Metropolitana O\'Higgins Maule y Ñuble Biobío',
        D: 'Regiones extremas Arica Parinacota Tarapacá y Atacama norte grande'
      },
      correcta: 'A',
      explicacion: 'Pág. 3, Dato 5 y Araneda et al. (2021): las regiones australes de Aysén, Los Lagos, Magallanes y Los Ríos concentran históricamente las tasas más altas de suicidio en adolescentes y jóvenes en Chile.'
    },
    {
      id: 'COM-Q03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '3',
      subtema: 'CASEN 2024: pobreza multidimensional y Gini',
      dificultad: 'media',
      escenario: 'El municipio actualiza su diagnóstico de determinantes sociales con CASEN 2024 y pregunta por la pobreza multidimensional, la desigualdad de ingresos y su relevancia para el riesgo suicida comunitario.',
      pregunta: '¿Qué cifras de pobreza multidimensional y Gini corresponden a CASEN 2024?',
      opciones: {
        A: 'Pobreza multidimensional diecisiete siete por ciento Gini cuarenta seis',
        B: 'Pobreza extrema seis nueve por ciento Gini cuarenta seis',
        C: 'Pobreza multidimensional diecisiete siete por ciento Gini cero treinta',
        D: 'Pobreza ingresos diecisiete tres por ciento Gini cuarenta seis'
      },
      correcta: 'A',
      explicacion: 'Pág. 3, Dato 6: CASEN 2024 muestra pobreza por ingresos de 17,3 %, pobreza extrema de 6,9 %, pobreza multidimensional de 17,7 % y Gini de 0,46; estas cifras expresan desigualdad persistente.'
    },
    {
      id: 'COM-Q04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '3',
      subtema: 'SENDA: consumo, embriaguez y riesgo por dependencia',
      dificultad: 'media',
      escenario: 'En una asamblea comunitaria se discute el consumo de alcohol y drogas. El equipo debe citar las cifras de SENDA sobre consumo, embriaguez y riesgo suicida según dependencia.',
      pregunta: '¿Qué cifras de consumo y riesgo suicida reporta SENDA según el manual?',
      opciones: {
        A: 'Consumo treinta cuatro coma seis embriaguez cuarenta siete coma dos',
        B: 'Consumo cuarenta siete coma dos embriaguez treinta cuatro coma seis',
        C: 'Dependencia diecinueve coma dos riesgo treinta y dos coma uno',
        D: 'Dependencia cuarenta siete coma dos riesgo treinta dos coma uno'
      },
      correcta: 'A',
      explicacion: 'Pág. 3, Dato 7: el 34,6 % de la población declaró haber consumido alcohol en el último mes en 2024, y el 47,2 % de quienes consumieron reportó un episodio de embriaguez (SENDA, 2025). Además, entre personas con dependencia el riesgo de suicidio alcanza 32,1 %, frente a 19,2 % sin dependencia.'
    },
    {
      id: 'COM-Q05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '3',
      subtema: 'Método Hanlon: criterios de priorización',
      dificultad: 'media',
      escenario: 'El equipo territorial tiene varios problemas de salud comunitaria y debe priorizar con método Hanlon antes de asignar recursos para la prevención del suicidio.',
      pregunta: '¿Qué criterios combina el método Hanlon para priorizar problemas comunitarios?',
      opciones: {
        A: 'Magnitud gravedad eficacia intervención viabilidad implementación y costo político',
        B: 'Magnitud gravedad eficacia intervención viabilidad implementación y cobertura local',
        C: 'Magnitud gravedad eficacia intervención viabilidad implementación y presupuesto anual',
        D: 'Magnitud gravedad eficacia intervención viabilidad implementación cuatro criterios exactos'
      },
      correcta: 'D',
      explicacion: 'Pág. 3, Dato 15 y pág. 4-5 (Paso 6): el método Hanlon combina cuatro criterios: magnitud (cuántas personas afecta), gravedad (cuánto daño produce), eficacia de la intervención (qué tanto puede reducirse el problema) y viabilidad de implementación.'
    },
    {
      id: 'COM-Q06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '3',
      subtema: 'Gatekeeper y modelo DAS',
      dificultad: 'media',
      escenario: 'La Estrategia Nacional capacita gatekeepers en la comunidad para detectar señales, brindar primer apoyo y facilitar derivación oportuna.',
      pregunta: '¿Qué modelo y rol describe correctamente al gatekeeper según el manual?',
      opciones: {
        A: 'Modelo DAS detecta acompaña deriva sin diagnosticar ni tratar',
        B: 'Modelo DAS diagnostica trata y hospitaliza casos graves en territorio',
        C: 'Modelo Hanlon detecta acompaña deriva sin diagnosticar ni tratar casos',
        D: 'Modelo DAS deriva solo después confirmar diagnóstico clínico estructurado'
      },
      correcta: 'A',
      explicacion: 'Pág. 3, Dato 12: el modelo DAS —Detectar, Acompañar, Derivar— es la metodología nacional de formación de gatekeepers; el gatekeeper no diagnostica ni trata: detecta señales, brinda un primer apoyo y facilita la derivación oportuna.'
    },
    {
      id: 'COM-Q07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '7-8',
      subtema: 'Viñeta 1: comuna rural austral y restricción de medios',
      dificultad: 'alta',
      escenario: 'En una comuna rural de Los Lagos, hombres de 40 a 60 años mueren por suicidio; hay armas de caza y plaguicidas en domicilios, sin psicólogo ni psiquiatra local.',
      pregunta: '¿Qué hipótesis de riesgo comunitario y acción prioritaria corresponden al caso?',
      opciones: {
        A: 'Riesgo alto; priorizar restricción de medios y telemedicina local efectiva',
        B: 'Riesgo bajo; priorizar campañas comunicacionales y talleres grupales en comunidad',
        C: 'Riesgo crítico; priorizar hospitalización prolongada de todos hombres rurales afectados',
        D: 'Riesgo moderado; priorizar cupos psiquiátricos sin restricción medios letales domiciliarios'
      },
      correcta: 'A',
      explicacion: 'Pág. 7-8 (VIN-COM-001): riesgo comunitario alto por convergencia de ruralidad, acceso a medios letales, estigma y ausencia de servicios. La restricción de medios es la intervención comunitaria con mayor evidencia, junto con la telemedicina como puente.'
    },
    {
      id: 'COM-Q08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '8-9',
      subtema: 'Viñeta 2: barrio periférico, consumo y estigma',
      dificultad: 'alta',
      escenario: 'Un barrio periférico con tres suicidios juveniles en ocho meses presenta desempleo, consumo de alcohol y pasta base, estigma vecinal («era cuestión de tiempo») y CESFAM a 45 minutos con horarios incompatibles.',
      pregunta: '¿Qué nivel de riesgo comunitario y factor central describe el manual?',
      opciones: {
        A: 'Riesgo bajo; sin determinantes sociales relevantes ni barreras acceso',
        B: 'Riesgo alto; acumulación determinantes sociales, consumo y estigma',
        C: 'Riesgo crítico; solo por ubicación geográfica periférica del barrio',
        D: 'Riesgo moderado; solo por falta de talleres municipales periódicos'
      },
      correcta: 'B',
      explicacion: 'Pág. 8-9 (VIN-COM-002): riesgo comunitario alto por acumulación de determinantes sociales: pobreza, desempleo juvenil, consumo problemático (riesgo 32,1 % con dependencia vs 19,2 % sin dependencia), estigma y barreras de acceso.'
    },
    {
      id: 'COM-Q09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '11-12',
      subtema: 'Viñeta 3: comuna austral, pueblos originarios y brecha extrema',
      dificultad: 'alta',
      escenario: 'Comuna austral con 95 % ruralidad, tasa histórica 2,3 veces el promedio nacional, 40 % población mapuche-huilliche, 89 % de fallecidos con acceso a medio letal y un solo psiquiatra regional.',
      pregunta: '¿Qué nivel de riesgo y determinante cultural señala el manual en este caso?',
      opciones: {
        A: 'Riesgo alto; ausencia total de determinantes culturales y territoriales',
        B: 'Riesgo moderado; solo por falta de presupuesto municipal anual',
        C: 'Riesgo crítico; pérdida territorio, cultura y lengua no capturada',
        D: 'Riesgo bajo; oferta regional de especialistas cubre toda la demanda'
      },
      correcta: 'C',
      explicacion: 'Pág. 11-12 (VIN-COM-003): riesgo comunitario crítico por región austral con tasas máximas, ruralidad extrema, métodos letales y brecha de servicios; la pérdida de territorio, cultura y lengua es determinante cultural no capturado por modelos estándar.'
    },
    {
      id: 'COM-Q10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '13-14',
      subtema: 'Viñeta 4: escuela como nodo comunitario y protocolo 24h',
      dificultad: 'alta',
      escenario: 'Liceo municipal con 1.200 estudiantes, una psicóloga, protocolo 24h activado tras intento de estudiante de 16 años con ciberacoso, pero derivación a COSAM con espera de tres semanas y sin coordinación formalizada.',
      pregunta: '¿Qué riesgo comunitario y brecha critica el manual en este caso escolar?',
      opciones: {
        A: 'Riesgo bajo; protocolo 24h garantiza continuidad sin coordinación clínica efectiva',
        B: 'Riesgo alto; ciberacoso, brecha psicosocial escolar y gap de derivación',
        C: 'Riesgo crítico; solo por el tamaño del establecimiento educacional municipal',
        D: 'Riesgo moderado; solo por ausencia de talleres de autocuidado para docentes'
      },
      correcta: 'B',
      explicacion: 'Pág. 13-14 (VIN-COM-004): riesgo comunitario alto en entorno escolar por ciberacoso, exclusión, presión académica, brecha psicosocial y gap de derivación a COSAM; el protocolo 24h sin coordinación clínica efectiva es un trámite sin continuidad.'
    },

    // ===== APARTADO 2 =====
    {
      id: 'COM-Q11',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '16-17',
      subtema: 'Brecha de servicios: medición real',
      dificultad: 'media',
      escenario: 'Un barrio periférico tiene CESFAM a 45 minutos en micro y horarios incompatibles con turnos laborales de las madres. El equipo discute cómo medir la brecha de servicios.',
      pregunta: '¿Cómo debe medirse la brecha de servicios según el manual comunitario?',
      opciones: {
        A: 'En horas viaje meses espera y puertas que no abren',
        B: 'Solo por existencia CESFAM porque servicio garantiza accesibilidad real local',
        C: 'Con número profesionales por habitante sin considerar horarios atención reales',
        D: 'Solo encuestas satisfacción usuarios porque percepción refleja accesibilidad real territorio'
      },
      correcta: 'A',
      explicacion: 'Pág. 6 y 16-17: la brecha de servicios es la diferencia entre necesidad y oferta real; se mide en horas de viaje, meses de espera y puertas que no se abren, sin confundir existencia con accesibilidad.'
    },
    {
      id: 'COM-Q12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '4',
      subtema: 'Protocolo comunitario: primer paso',
      dificultad: 'media',
      escenario: 'El equipo municipal inicia el diagnóstico comunitario de riesgo suicida y consulta el orden del protocolo de nueve pasos antes de convocar a la comunidad.',
      pregunta: '¿Cuál es el primer paso del protocolo de diagnóstico comunitario según el manual?',
      opciones: {
        A: 'Aplicar tamizaje C-SSRS en todos los habitantes comuna',
        B: 'Priorizar problemas usando método Hanlon con equipo municipal',
        C: 'Delimitar territorio y problema que motiva la convocatoria',
        D: 'Traducir diagnóstico en teoría cambio acciones priorizadas responsables'
      },
      correcta: 'C',
      explicacion: 'Pág. 4, Paso 1: delimitar el territorio y el problema —unidad de análisis (comuna, sector, barrio, escuela, comunidad rural) y evento o dato que motivó la convocatoria—. Sin esta delimitación, el diagnóstico se dispersa.'
    },
    {
      id: 'COM-Q13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '19',
      subtema: 'Estigma comunitario: lectura e intervención',
      dificultad: 'media',
      escenario: 'Vecinos comentan «esos chicos se drogaban, era cuestión de tiempo» y familias evitan hablar de suicidio. El equipo pregunta cómo leer e intervenir el estigma comunitario.',
      pregunta: '¿Cómo se clasifica e interviene el estigma comunitario según el manual?',
      opciones: {
        A: 'Actitud individual; charlas aisladas sin reducción estigma ni participación comunitaria',
        B: 'Norma colectiva moderado-alto; intervención con reducción estigma y comunicación responsable',
        C: 'Norma individual riesgo bajo; intervención solo cuando ocurra nuevo caso',
        D: 'Norma colectiva riesgo crítico; derivación masiva urgencia sin componente estigma'
      },
      correcta: 'B',
      explicacion: 'Pág. 6 y 17-18: el estigma comunitario es una norma colectiva que desvaloriza a quien presenta ideación o intento; cuando se expresa en frases como «era cuestión de tiempo» o «qué dirán los vecinos», el riesgo es moderado-alto y toda intervención debe incluir un componente explícito de reducción del estigma y comunicación responsable.'
    },
    {
      id: 'COM-Q14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '3',
      subtema: 'Estrategia Nacional: tres pilares',
      dificultad: 'media',
      escenario: 'La Estrategia Nacional 2025–2034 organiza la respuesta del sistema en tres pilares y seis componentes. El equipo territorial consulta cuáles son los pilares.',
      pregunta: '¿Cuáles son los tres pilares de la Estrategia Nacional según el manual?',
      opciones: {
        A: 'Gobernanza coordinación intersectorial evidencia y equidad e inclusión',
        B: 'Gobernanza centralizada evidencia y equidad sin inclusión comunitaria',
        C: 'Financiamiento privado evidencia y equidad e inclusión territorial',
        D: 'Gobernanza coordinación intersectorial presupuesto y equidad e inclusión'
      },
      correcta: 'A',
      explicacion: 'Pág. 3: la Estrategia Nacional para la Prevención del Suicidio 2025–2034 organiza la respuesta en tres pilares: gobernanza y coordinación intersectorial; toma de decisiones informada por la evidencia; y equidad e inclusión.'
    },
    {
      id: 'COM-Q15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '6-7',
      subtema: 'C-SSRS comunitaria y ruta de derivación',
      dificultad: 'media',
      escenario: 'Una agente comunitaria aplica C-SSRS en aproximadamente cinco minutos en contexto comunitario y obtiene resultado positivo. El equipo pregunta qué condición exige el manual para que el tamizaje sea efectivo.',
      pregunta: '¿Qué condición exige el manual para que el tamizaje comunitario sea efectivo?',
      opciones: {
        A: 'Ruta derivación definida; tamizaje sin destino es intervención fallida',
        B: 'Aplicar instrumento y cerrar contacto; positivo no requiere derivación',
        C: 'Derivar solo casos graves; tamizaje comunitario no necesita ruta',
        D: 'Hospitalizar todos tamizajes positivos; ruta derivación no es necesaria'
      },
      correcta: 'A',
      explicacion: 'Pág. 6-7 (1.5): un tamizaje positivo en contexto comunitario exige una ruta de derivación definida; sin esa ruta, el tamizaje no reduce el riesgo y es una intervención fallida.'
    },
    {
      id: 'COM-Q16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '16-17',
      subtema: 'Lista de chequeo mínima comunitaria',
      dificultad: 'alta',
      escenario: 'Al cierre del diagnóstico comunitario, el equipo nota que falta información sobre mapeo de medios letales, capacidad de respuesta real, estigma y protocolo de postvención.',
      pregunta: '¿Qué regla operativa establece el manual cuando falta información comunitaria?',
      opciones: {
        A: 'Si falta un área, diagnóstico comunitario queda incompleto y no debe cerrarse',
        B: 'Si falta un área, diagnóstico comunitario puede cerrarse igual sin fuente',
        C: 'Si falta un área, solo se anota como vacío neutro sin hallazgo',
        D: 'Si falta un área, se prioriza igual usando solo datos administrativos'
      },
      correcta: 'A',
      explicacion: 'Pág. 16-17 (2.2): si alguna de las siete áreas no está documentada, el diagnóstico comunitario es incompleto. No debe cerrarse el proceso sin una fuente de información que la complete; la ausencia de dato es un hallazgo diagnóstico que indica debilidad del sistema de vigilancia o articulación local.'
    },

    // ===== APARTADO 3 =====
    {
      id: 'COM-Q17',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '19-20',
      subtema: 'Definición de diagnóstico comunitario del riesgo suicida',
      dificultad: 'media',
      escenario: 'Un equipo municipal confunde el diagnóstico comunitario con una encuesta de opinión, con un diagnóstico clínico agregado o con un listado de datos administrativos.',
      pregunta: '¿Qué define el manual como diagnóstico comunitario del riesgo suicida?',
      opciones: {
        A: 'Proceso sistemático identificación análisis priorización factores territoriales sociales culturales servicios',
        B: 'Encuesta opinión vecinal sobre percepciones suicidio sin datos epidemiológicos locales',
        C: 'Suma diagnósticos clínicos individuales sin lectura territorio ni recursos comunitarios',
        D: 'Listado datos administrativos defunciones sin narrativas comunitarias ni participación local'
      },
      correcta: 'A',
      explicacion: 'Pág. 19-20 (3.1): proceso sistemático de identificación, análisis y priorización de factores territoriales, sociales, culturales y de servicios que configuran la vulnerabilidad colectiva al suicidio en un territorio definido, para orientar intervenciones intersectoriales. No es un diagnóstico clínico agregado ni una encuesta de opinión.'
    },
    {
      id: 'COM-Q18',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '20',
      subtema: 'Ruralidad: mecanismo sobre letalidad y crisis',
      dificultad: 'alta',
      escenario: 'El equipo explica por qué la ruralidad opera sobre las muertes consumadas pero no sobre los intentos, y pregunta qué mecanismo describe el manual.',
      pregunta: '¿Qué mecanismo explica el efecto de la ruralidad según el manual?',
      opciones: {
        A: 'Opera sobre letalidad método y probabilidad crisis convertirse en muerte',
        B: 'Opera solo sobre frecuencia intentos sin diferencias en muertes consumadas',
        C: 'Opera exclusivamente por pobreza extrema sin rol acceso medios letales',
        D: 'Opera solo en mujeres y adolescentes sin afectar hombres adultos'
      },
      correcta: 'A',
      explicacion: 'Pág. 20 (3.2): la ruralidad opera tanto en la letalidad del método como en la probabilidad de que una crisis se convierta en muerte; la asociación se observa en muertes consumadas, no en intentos.'
    },
    {
      id: 'COM-Q19',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '17-18',
      subtema: 'Desigualdad territorial: promedios y bolsas de riesgo',
      dificultad: 'media',
      escenario: 'Una región tiene tasa promedio normal, pero una comuna rural tiene tasa tres veces superior. El equipo regional propone usar el promedio para distribuir recursos.',
      pregunta: '¿Qué error comunitario se comete al usar solo promedios regionales?',
      opciones: {
        A: 'Oculta bolsas alto riesgo y concentración desventajas estructurales locales',
        B: 'Aumenta visibilidad comunas rurales y prioriza recursos adecuados oportunamente',
        C: 'Elimina desigualdad territorial porque promedios reflejan toda población regional completa',
        D: 'Garantiza equidad acceso sin desagregar comuna sector etario local'
      },
      correcta: 'A',
      explicacion: 'Pág. 5-6, 17-18 y 20 (3.3): usar solo tasas nacionales o regionales sin desagregar por comuna o sector oculta bolsas de alto riesgo. El promedio regional puede invisibilizar una comuna con tasa tres veces superior.'
    },
    {
      id: 'COM-Q20',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '20',
      subtema: 'Estigma comunitario: norma que inhibe búsqueda de ayuda',
      dificultad: 'media',
      escenario: 'En una comunidad rural las familias ocultan antecedentes de suicidio y líderes minimizan el problema. El equipo necesita definir el estigma para fundamentar una intervención.',
      pregunta: '¿Cómo define el manual el estigma comunitario del suicidio?',
      opciones: {
        A: 'Norma social compartida que desvaloriza, culpabiliza y sostiene silencio comunitario',
        B: 'Actitud individual aislada que no afecta búsqueda de ayuda comunitaria',
        C: 'Problema exclusivamente clínico que se resuelve con tratamiento farmacológico',
        D: 'Dato administrativo sin relación con barreras de acceso a servicios'
      },
      correcta: 'A',
      explicacion: 'Pág. 20 (3.4): el estigma comunitario es un conjunto de normas sociales compartidas que desvalorizan a quien presenta ideación o conducta suicida, culpabilizan a la víctima o su familia y sostienen el silencio; funciona como barrera estructural que inhibe la búsqueda de ayuda.'
    },
    {
      id: 'COM-Q21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '11-12',
      subtema: 'Determinante cultural en pueblos originarios',
      dificultad: 'alta',
      escenario: 'En una comuna austral, líderes mapuche-huilliche reportan «pérdida de territorio, cultura y lengua» y exigen «sanación comunitaria, no solo clínica». El equipo pregunta por el determinante cultural.',
      pregunta: '¿Qué determinante específico destaca el manual en pueblos originarios?',
      opciones: {
        A: 'Pérdida territorio cultura lengua no capturada modelos estándar clínicos',
        B: 'Ausencia total conflictos territoriales y buena conectividad vial digital',
        C: 'Mayor acceso servicios especializados y ausencia estigma comunitario local',
        D: 'Pobreza exclusivamente urbana y desempleo profesional sin ruralidad extrema'
      },
      correcta: 'A',
      explicacion: 'Pág. 11-12 (VIN-COM-003) y pág. 19 (error 7): la pérdida territorial, idiomática y cosmológica en pueblos originarios es un factor de riesgo específico no capturado por los modelos estándar; exige co-diseño culturalmente pertinente.'
    },
    {
      id: 'COM-Q22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '13-14',
      subtema: 'Postvención comunitaria tras un suicidio',
      dificultad: 'media',
      escenario: 'Ocurre un suicidio en la comunidad escolar/territorial y el equipo debe activar acciones en 24 horas para contener el contagio y apoyar a los contactos.',
      pregunta: '¿Qué debe incluir la postvención comunitaria según el manual?',
      opciones: {
        A: 'Apoyo familia contactos contención contagio comunicación responsable evaluación pares',
        B: 'Asamblea general abierta sin protocolo comunicación responsable ni contagio escolar',
        C: 'Ocultar caso familiares evitar comunicación institucional y derivar solo curso',
        D: 'Cerrar establecimiento escolar sin apoyo familia ni evaluación riesgo pares'
      },
      correcta: 'A',
      explicacion: 'Pág. 6 (Diccionario) y pág. 13-14 (VIN-COM-004): la postvención comunitaria incluye apoyo a familia y contactos, contención del contagio, comunicación responsable y evaluación de riesgo en pares; debe activarse en 24 horas.'
    }
  ],

  verificacion: [
    { pagina: '1', tarjetas: ['COM-T01'] },
    { pagina: '2', tarjetas: ['COM-T02', 'COM-T03', 'COM-T04', 'COM-T05', 'COM-T07'] },
    { pagina: '2-3', tarjetas: ['COM-T05', 'COM-T07'] },
    { pagina: '3', tarjetas: ['COM-T06', 'COM-T08', 'COM-T09'] },
    { pagina: '4', tarjetas: ['COM-T10'] },
    { pagina: '4-5', tarjetas: ['COM-T11'] },
    { pagina: '5', tarjetas: ['COM-T12'] },
    { pagina: '5-6', tarjetas: ['COM-T13'] },
    { pagina: '6', tarjetas: ['COM-T14'] },
    { pagina: '6-7', tarjetas: ['COM-T15'] },
    { pagina: '7-8', tarjetas: ['COM-T16'] },
    { pagina: '7-9', tarjetas: ['COM-T16'] },
    { pagina: '8-9', tarjetas: ['COM-T17'] },
    { pagina: '9-11', tarjetas: ['COM-T17'] },
    { pagina: '11-12', tarjetas: ['COM-T18'] },
    { pagina: '11-13', tarjetas: ['COM-T18'] },
    { pagina: '13-14', tarjetas: ['COM-T19'] },
    { pagina: '13-15', tarjetas: ['COM-T19'] },
    { pagina: '15-16', tarjetas: ['COM-T20'] },
    { pagina: '16-17', tarjetas: ['COM-T21'] },
    { pagina: '17-18', tarjetas: ['COM-T22'] },
    { pagina: '18-19', tarjetas: ['COM-T23'] },
    { pagina: '19', tarjetas: ['COM-T24', 'COM-T25'] },
    { pagina: '19-20', tarjetas: ['COM-T25'] },
    { pagina: '20', tarjetas: ['COM-T26', 'COM-T27', 'COM-T28'] }
  ]
};