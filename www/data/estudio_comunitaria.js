// data/estudio_comunitaria.js
// Material de estudio guiado — Área Comunitaria (MIC-II)
// Fuente: ME_MIC-2_Comunitaria.docx / comunitaria.md
// Estructura compatible con app.js → loadStudyArea('comunitaria')

export const estudioComunitaria = {
  titulo: 'Material de Estudio — Diagnóstico de Riesgo Suicida en el Ámbito Comunitario',
  area: 'comunitaria',
  fuente: 'ME_MIC-2_Comunitaria.docx',
  tarjetas: [
    // ==================== CAPÍTULO 1 ====================
    {
      id: 'COM-T01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Contextualización mundial, Américas y modelos explicativos',
      pagina: '2',
      contenido: `• Magnitud global: Más de 720.000 personas mueren por suicidio cada año (73 % ocurre en países de ingresos bajos y medios); constituye la tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
• Multicausalidad y modelos teóricos: Convergen dimensiones biológicas, psicológicas, sociales y culturales. Durkheim (1897) advierte que el debilitamiento de la integración y regulación social incide en su ocurrencia; Joiner (2005) (Teoría Interpersonal) lo explica desde la pertenencia frustrada y la percepción de ser una carga para otros.
• Panorama de las Américas: Es la única región de la OMS con incremento sostenido de mortalidad por suicidio desde el año 2000. En 2021 murieron más de 18.000 jóvenes de 10 a 24 años; su tasa subió 38 % en dos décadas (vs. 17 % en población general), con aceleración en niñas y en el grupo de 10 a 14 años (OPS, 2026).
• Factores asociados en jóvenes: Consumo de sustancias, exposición excesiva a entornos digitales, ciberacoso, presión social y fácil acceso a medios letales.`
    },
    {
      id: 'COM-T02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Chile, ruralidad y determinantes sociales (CASEN 2024 y SENDA)',
      pagina: '2-3',
      contenido: `• Situación nacional y demanda asistencial: Tasa en torno a 11 por 100.000 habitantes, en línea con el promedio OCDE (OECD, 2025), afectando principalmente a hombres adultos y personas mayores. En el SSMSO (2025) hubo 3.629 urgencias por suicidalidad (+29,3 % respecto a 2024) y 108 suicidios: la demanda crece incluso cuando la mortalidad baja o se estabiliza.
• Desigualdad por ruralidad: Vivir en zonas rurales aumenta 1,22 veces el riesgo de muerte por suicidio frente a zonas urbanas (Barry et al., 2020), concentrándose en hombres (RR 1,41) sin diferencia en mujeres ni en intentos no fatales. Explicación: aislamiento, acceso a medios letales, estigma y menor oferta especializada (Casant & Helbich, 2022). En Chile, las tasas juveniles más altas se concentran en regiones australes: Aysén, Los Lagos, Magallanes y Los Ríos (Araneda et al., 2021).
• Determinantes socioeconómicos (CASEN 2024): Pobreza por ingresos 17,3 %, pobreza extrema 6,9 %, pobreza multidimensional 17,7 % (incluye conectividad digital y cuidados) y desigualdad persistente (Gini 0,46).
• Consumo de alcohol y drogas (SENDA, 2025): 34,6 % consumió alcohol en el último mes (mínimo desde 1994), pero 47,2 % de quienes consumieron reportó embriaguez. En personas con dependencia, el riesgo suicida sube a 32,1 % vs. 19,2 % sin dependencia.`
    },
    {
      id: 'COM-T03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.1 Estrategia Nacional 2025–2034, Gatekeepers (DAS) y datos clave',
      pagina: '3',
      contenido: `• Estrategia Nacional para la Prevención del Suicidio 2025–2034 (MINSAL):
  - Tres pilares: gobernanza y coordinación intersectorial; toma de decisiones informada por evidencia; equidad e inclusión.
  - Seis componentes: prevención comunitaria, reducción de medios, comunicación segura, sistema de ayuda en crisis, continuidad de cuidados y postvención.
  - Prevención comunitaria: sensibilización, información y formación ejecutada junto a organizaciones comunitarias y municipios.
  - Reducción de medios: regular, prohibir o dificultar acceso a métodos letales; mapeo regional de medios y puntos críticos, barreras físicas y difusión de canales de crisis.
• Gestores y Gatekeepers (Modelo DAS): Se incorpora un gestor de prevención del suicidio por Servicio de Salud y se capacitan gatekeepers comunitarios (docentes, funcionarios públicos, líderes) bajo metodología DAS (Detectar, Acompañar, Derivar): no diagnostican ni tratan, detectan señales, brindan primer apoyo y facilitan derivación (> 3.200 capacitados en 13 regiones entre 2024 y 2026; MINSAL, 2026).
• Otros indicadores clave del entorno comunitario-institucional: > 50 % de docentes chilenos presenta malestar emocional/agotamiento y 4 de cada 10 sufrió agresiones (CILED-UDD, 2025); trastornos mentales concentraron ~31 % de licencias médicas en 2025 (SUSESO, 2026).`
    },
    {
      id: 'COM-T04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.3 Protocolo de diagnóstico comunitario en 9 pasos (Pasos 1 a 5)',
      pagina: '4',
      contenido: `Responde cuatro preguntas: ¿qué pasa en este territorio?, ¿por qué pasa?, ¿qué recursos existen?, ¿qué debe hacerse primero?
• Paso 1. Delimitar el territorio y el problema: Definir unidad de análisis (comuna, barrio, escuela, sector rural) y evento detonante (aumento de muertes, intentos en un grupo etario, demanda vecinal, evaluación anual).
• Paso 2. Revisar datos disponibles: Reunir fuentes secundarias: defunciones (DEIS, Seremi), urgencias por suicidalidad (CESFAM, hospital), derivaciones a salud mental, licencias (SUSESO), Carabineros (violencia, armas), SAG (plaguicidas), CASEN y SENDA. Preguntarse qué NO dicen los registros (intentos no consultados y desesperanza oculta).
• Paso 3. Salir al territorio y escuchar a la comunidad: Combinar paseo por el barrio/observación participante, entrevistas a informantes clave (dirigentes vecinales, líderes religiosos, docentes rurales, carabineros de puesto, agentes comunitarios, lonko/werken, dirigentes gremiales), grupos focales (jóvenes, madres, personas mayores, trabajadores) y mapeo participativo de activos y riesgos.
• Paso 4. Caracterizar factores y recursos en 5 dimensiones: Territorial, sociodemográfica, de salud mental, psicosocial (estigma, cohesión, violencia, capital social) y de capacidades (organizaciones, presupuesto, protocolos).
• Paso 5. Aplicar tamizaje cuando corresponda: C-SSRS (~5 min) ordena entrevista y dispara derivación. Ante señales de alerta preguntar directamente. Un tamizaje sin ruta de derivación es una intervención fallida.`
    },
    {
      id: 'COM-T05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.3 Protocolo de diagnóstico comunitario en 9 pasos (Pasos 6 a 9)',
      pagina: '4-5',
      contenido: `• Paso 6. Priorizar problemas con método explícito (Método Hanlon): Combina cuatro criterios: Magnitud (A: personas afectadas), Gravedad (B: daño/mortalidad/letalidad), Eficacia de la intervención (C: capacidad de reducción con medidas disponibles) y Viabilidad/Factibilidad (D: pertinencia, economía, aceptabilidad, recursos, legalidad —criterios PEARL—). En suicidio ponderar mortalidad, carga de intentos, concentración territorial y medios letales modificables.
• Paso 7. Formular nivel de riesgo comunitario e hipótesis diagnóstica:
  - Alto: por ruralidad + medios letales + brecha de servicios; o por acumulación de determinantes sociales (pobreza, desempleo, consumo, estigma, barreras de acceso).
  - Crítico: por desigualdad territorial histórica (tasas 2–3x promedio nacional, pérdida cultural en pueblos originarios, oferta mínima).
  - Moderado-alto: por estigma y silencio comunitario.
  - La hipótesis debe nombrar territorio, grupo afectado, determinantes centrales y recursos movilizables.
• Paso 8. Traducir en teoría de cambio y acciones priorizadas: Definir qué cambia, responsable, recursos e indicador: protocolos en CESFAM, gatekeepers DAS, restricción de medios, línea *4141, postvención y coordinación con red de salud.
• Paso 9. Documentar, reevaluar y ajustar: Incorporar en Plan Comunal de Salud Mental o PLADECO con línea base e indicadores; reevaluar anualmente o ante crisis sectoriales/cierres laborales.`
    },
    {
      id: 'COM-T06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.4 Diccionario operacional comunitario (9 conceptos clave)',
      pagina: '5-6',
      contenido: `• Ruralidad: Baja densidad poblacional con mayor riesgo de muerte (RR 1,22; RR 1,41 en hombres), mediada por aislamiento, medios letales, estigma y baja oferta. Acción: desagregar por sexo, mapear medios locales y medir distancia real a especialistas.
• Desigualdad territorial: Diferencias sistemáticas e injustas en tasas, acceso y determinantes. Acción: evitar promedios regionales que oculten bolsas de riesgo; desagregar por comuna, sector y edad.
• Estigma comunitario: Norma compartida que desvaloriza, culpabiliza y silencia («era cuestión de tiempo», «qué dirán los vecinos»). Acción: riesgo moderado-alto; incluir componente explícito de reducción del estigma y comunicación responsable.
• Acceso a medios letales: Disponibilidad física/cultural de métodos letales en hogares y espacios públicos. Acción: mayor evidencia preventiva; mapear armas, plaguicidas, alturas y coordinar retiro, sustitución o barreras.
• Brecha de servicios: Diferencia entre necesidad y oferta real. Acción: medir en horas de viaje, meses de espera y puertas cerradas; no confundir existencia con accesibilidad.
• Capital social: Redes de confianza, reciprocidad y participación. Acción: integrar organizaciones, líderes y espacios seguros; no reemplaza servicios, pero facilita que lleguen.
• Postvención comunitaria: Acciones tras un suicidio (apoyo a familia/contactos, contención de contagio, comunicación responsable, tamizaje en pares). Acción: activar en 24 horas.
• Gatekeeper: Actor comunitario capacitado en DAS. Acción: integrarlo como eslabón activo hacia la red, no como espectador.
• Método Hanlon: Priorización según magnitud, gravedad, eficacia y viabilidad para justificar dónde intervenir primero.`
    },
    {
      id: 'COM-T07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.5 Interpretación de instrumentos en contexto comunitario',
      pagina: '6-7',
      contenido: `• C-SSRS (Columbia-Suicide Severity Rating Scale):
  - Administración breve (~5 minutos) aplicable en contextos comunitarios (laborales, escolares, familiares) y equipos de salud.
  - Escala gradual de 6 niveles: 1) deseo de estar muerto; 2) pensamientos activos no específicos; 3) ideación activa con método sin plan ni intención; 4) ideación activa con intención sin plan específico; 5) ideación activa con plan específico e intención; 6) conducta suicida.
  - Uso operacional: No es diagnóstico, sino ordenador de entrevista y disparador de decisiones. Un tamizaje positivo exige una ruta de derivación definida; sin ruta, el tamizaje no reduce el riesgo.
• PHQ-9 (Ítem 9):
  - Evalúa pensamientos de muerte o autolesión. Un ítem 9 positivo no diagnostica el nivel de riesgo: es señal para preguntar directamente y aplicar C-SSRS. Su valor comunitario es abrir la conversación, no cerrarla.
• Escalas complementarias (BHS, BDI-II): Aportan dimensión de desesperanza y gravedad depresiva, sin sustituir la lectura territorial.
• Regla transversal: Ninguna escala decide por el equipo. La escala ordena la pregunta; la decisión surge de combinar observación del territorio, informantes clave, datos epidemiológicos y recursos disponibles.`
    },
    {
      id: 'COM-T08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta 1 (VIN-COM-001) — Comuna rural austral y medios letales',
      pagina: '7-9',
      contenido: `• Contexto y relato (datos ficticios): Comuna rural de Los Lagos (8.000 hab., 40 % rural dispersa). Tres muertes por suicidio en 6 meses en hombres de 40–60 años, agricultores/temporeros sin contrato estable, con acceso a armas de caza inscritas y plaguicidas agrícolas en domicilios. Sin psicólogo ni psiquiatra local (hospital base a 3 h en bus). Familias expresan «vergüenza» y «qué dirán los vecinos», evitando grupos de duelo. CESFAM sin protocolo (médico atiende 40 pacientes/día); escuela rural reporta ausentismo en hijos de fallecidos; plan comunal desde 2019 sin presupuesto; líderes mapuche-huilliche reportan «pérdida de territorio y cultura».
• Protectores: Juntas de vecinos activas, equipo municipal dispuesto a capacitarse, escuela rural como contacto, iglesia evangélica ofrece espacio, carabineros de puesto colaboran y líderes mapuche piden «sanación comunitaria».
• Hipótesis y resolución: Riesgo comunitario ALTO por ruralidad (RR 1,22; RR 1,41 en hombres; Barry et al., 2020), acceso a medios letales, estigma y brecha de servicios en región de alta tasa histórica (Araneda et al., 2021). Acciones: protocolo CESFAM + telemedicina, gatekeepers DAS, mapeo y restricción de plaguicidas/armas, línea *4141, grupo de postvención con iglesia/escuela y co-diseño con comunidades mapuche-huilliche; evaluar tamizados y derivaciones en 3 meses.`
    },
    {
      id: 'COM-T09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta 2 (VIN-COM-002) — Barrio periférico urbano, pobreza y consumo',
      pagina: '9-11',
      contenido: `• Contexto y relato (datos ficticios): Barrio periférico urbano (15.000 hab., 30 % hogares monoparentales, 40 % jefas sin cotizaciones). Tres suicidios de varones de 18–24 años en 8 meses, desempleados/informales, con consumo problemático de alcohol y pasta base. Sin centro comunitario; cancha sin luz tomada por microtráfico nocturno. Estigma explícito: «esos chicos se drogaban, era cuestión de tiempo». CESFAM a 45 min con horarios incompatibles. Municipio dicta «talleres de autocuidado» con asistencia de 4 personas. Escuela con 15 % deserción y 30 % ausentismo crónico (1 psicóloga para 800 estudiantes). Jóvenes: «no hay nada para hacer, nadie nos escucha».
• Protectores: Junta de vecinos activa, madres jefas de hogar referentes, iglesias con espacio físico, carabineros sectoriales, psicóloga escolar y jóvenes dispuestos a dialogar.
• Hipótesis y resolución: Riesgo comunitario ALTO por acumulación de determinantes sociales (pobreza, desempleo juvenil, consumo —32,1 % riesgo con dependencia vs. 19,2 % sin dependencia; SENDA—, estigma y barreras horarias/geográficas). Acciones: centro comunitario con horario extendido, articular iglesias con CESFAM, capacitar dirigentes y madres en DAS, C-SSRS con ruta en CESFAM/escuela, recuperar espacios seguros y restringir medios; evaluar jóvenes contactados y derivaciones a tratamiento en 6 meses.`
    },
    {
      id: 'COM-T10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta 3 (VIN-COM-003) — Comuna austral, pueblos originarios y brecha extrema',
      pagina: '11-13',
      contenido: `• Contexto y relato (datos ficticios): Comuna austral de Aysén (95 % rural, 25.000 hab., tasa histórica 2,3x promedio nacional, 40 % población mapuche-huilliche). En 5 años: 18 suicidios (72 % hombres, 44 % entre 20–44 años, 61 % rural dispersa, 89 % con medio letal en casa/trabajo). Pueblos originarios reportan «pérdida de territorio, cultura y lengua» y exigen «sanación comunitaria, no solo clínica». Solo 1 psiquiatra regional (visita mensual de 4 h), 2 psicólogos en hospital base, espera de 6 meses. Plan comunal sin presupuesto desde 2019; 60 % caminos de ripio con cortes invernales; caída de 60 % en captura pesquera artesanal y endeudamiento; escuelas rurales sin dupla psicosocial.
• Protectores: Mesa intersectorial activa con CONADI y líderes mapuche-huilliche, diagnóstico local, voluntad política en actas, carabineros rurales y gremios de pescadores organizados.
• Hipótesis y resolución: Riesgo comunitario CRÍTICO por región austral de tasas máximas (Araneda et al., 2021), ruralidad extrema, 89 % acceso a medios letales, oferta mínima (1 psiquiatra regional) y determinante cultural no cubierto por modelos clínicos estándar. Acciones: co-diseñar plan culturalmente pertinente con pueblos originarios, asignar presupuesto real, telemedicina y restricción de medios; evaluar comunidades con plan co-diseñado y derivaciones al año.`
    },
    {
      id: 'COM-T11',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      titulo: '1.6 Viñeta 4 (VIN-COM-004) — Escuela como nodo comunitario y protocolo 24h',
      pagina: '13-15',
      contenido: `• Contexto y relato (datos ficticios): Liceo municipal RM (1.200 estudiantes, 80 docentes, 75 % SEP), protocolo 24h MINSAL/MINEDUC activado tras intento de estudiante de 16 años con ciberacoso grupal (6 semanas), exclusión, presión PAES, madre con depresión no tratada y padre ausente. Profesora jefa detectó aislamiento y baja de notas. Estudiante: «nadie me entiende... en el colegio nadie me ve». Una psicóloga escolar para 1.200 alumnos realizó primera contención y derivó a COSAM (cita en 3 semanas). Docentes: «no tenemos herramientas». Centro de estudiantes organizó vigilancia entre pares y exige ser escuchado; protocolo 24h activado sin coordinación clínica efectiva.
• Protectores: Centro de estudiantes activo, profesora jefa con vínculo, centro de padres movilizado, psicóloga escolar, protocolo 24h activado y red de pares.
• Hipótesis y resolución: Riesgo comunitario ALTO en entorno escolar (tasa adolescente 14–17 años subió 44 % en Chile entre 2021 y 2022; CJE-UC, 2025), por ciberacoso, exclusión, déficit psicosocial escolar y gap de 3 semanas a COSAM que vuelve el protocolo 24h un trámite sin continuidad. Acciones: formalizar enlace COSAM-escuela con responsable y plazo, capacitar docentes en DAS, asegurar medios domiciliarios, Plan de Seguridad con madre y centro de estudiantes, y postvención/contención de curso; evaluar tiempos de derivación y docentes capacitados en 3 meses.`
    },

    // ==================== CAPÍTULO 2 ====================
    {
      id: 'COM-T12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.1 Observación sistemática del territorio en 5 dimensiones y principio mixto',
      pagina: '15-16',
      contenido: `El diagnóstico comunitario articula observación sistemática con reconstrucción de la vida colectiva en cinco dimensiones:
1. Territorial: densidad poblacional, ruralidad, tiempo real de traslado a salud mental, medios letales (armas, plaguicidas, puentes/alturas), centros comunitarios, iluminación y conectividad vial/digital.
2. Sociodemográfica: pobreza por ingresos y multidimensional, desempleo, informalidad, migración, hogares monoparentales, población indígena, envejecimiento e índice de vulnerabilidad.
3. Salud mental comunitaria: tasas de suicidio e intentos (últimos 5 años por sexo, edad, sector y etnia), consumo problemático, cobertura real, listas de espera y protocolos financiados.
4. Psicosocial: estigma (encuestas validadas), cohesión y capital social (confianza, reciprocidad, participación), violencia interpersonal e intrafamiliar.
5. Recursos y capacidades: organizaciones de base, líderes naturales legitimados, espacios seguros, ratio de equipos territoriales, presupuesto municipal asignado/ejecutado y planes vigentes.
• Principio metodológico central: No basta con datos administrativos (DEIS, CASEN, SENDA, SUSESO), pues no capturan intentos sin consulta ni desesperanza silenciosa. Se deben triangular con datos primarios participativos (entrevistas, grupos focales, mapeo de activos/riesgos, observación directa y C-SSRS), con pertinencia territorial y cultural (MINSAL, 2025).`
    },
    {
      id: 'COM-T13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.2 Lista de chequeo mínima de 7 áreas y regla operativa',
      pagina: '16-17',
      contenido: `Todo diagnóstico comunitario debe documentar siete áreas críticas:
1. Datos epidemiológicos locales: registro comunal de suicidios e intentos (5 años) desagregado por sexo, edad, sector, método y etnia, compartido en tiempo real.
2. Mapeo de medios letales: censo de armas inscritas, plaguicidas agrícolas de alta toxicidad (registro SAG) y puntos críticos (puentes, alturas, vías férreas).
3. Capacidad de respuesta real: horarios y cobertura efectiva en CESFAM/hospital, tiempos de espera reales y protocolo de derivación urgente bidireccional.
4. Estigma y percepciones: encuestas validadas de percepción sobre salud mental/suicidio y narrativas locales que inhiben pedir ayuda.
5. Recursos comunitarios mapeados: inventario actualizado de organizaciones de base, líderes, espacios seguros, grupos de pares y presupuesto municipal específico (asignado, ejecutado y rendido).
6. Enfoque diferencial: datos desagregados para pueblos originarios, migrantes, diversidad sexual y personas en situación de calle.
7. Postvención: protocolo comunitario tras un suicidio (activación en 24 h, apoyo familiar, contención de contagio, comunicación responsable y evaluación de pares).
• REGLA OPERATIVA: Si falta cualquiera de las 7 áreas, el diagnóstico es INCOMPLETO y no debe cerrarse sin una fuente que complete el dato. La ausencia de dato no es un vacío neutro: es un hallazgo diagnóstico de debilidad en vigilancia o articulación.`
    },
    {
      id: 'COM-T14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.3 Formulación diferencial del riesgo y reglas «si ocurre X, entonces Y»',
      pagina: '17-18',
      contenido: `• Criterios jerarquizados de riesgo territorial:
  - Riesgo ALTO por ruralidad y medios letales: zona rural dispersa, armas/plaguicidas en hogares, distancia > 2 h a especialista, hombres de mediana edad (RR 1,22; RR 1,41 hombres).
  - Riesgo ALTO por acumulación de determinantes sociales: pobreza, desempleo juvenil, consumo problemático, estigma, barreras de acceso y falta de espacios seguros.
  - Riesgo CRÍTICO por desigualdad territorial histórica: tasas 2–3x promedio nacional, pueblos originarios con pérdida cultural y oferta mínima de servicios.
  - Riesgo MODERADO-ALTO por estigma y silencio comunitario: narrativas de culpa/vergüenza, ocultamiento y ausencia de conversación pública.
  - Capacidad protectora instalada: mesa intersectorial, organizaciones, datos, voluntad política y presupuesto reducen el riesgo solo si se ejecutan sostenidamente.
• Reglas condicionales «Si ocurre X → entonces Y»:
  - Sin registro desagregado de intentos no fatales → diagnóstico ciego; instalar vigilancia local antes de diseñar intervenciones.
  - Ruralidad + plaguicidas/armas sin servicios locales → riesgo alto; priorizar restricción de medios y telemedicina.
  - Estigma verbalizado («era cuestión de tiempo», «qué dirán») → riesgo moderado-alto; incluir reducción explícita de estigma.
  - Mesa intersectorial sin presupuesto ni responsable → capacidad nominal que no reduce el riesgo real.
  - Protocolo escolar 24h sin enlace clínico efectivo con COSAM → trámite sin continuidad; el riesgo persiste.
  - Organizaciones activas y líderes legitimados → capital social movilizable que debe integrarse al diseño y ejecución.`
    },
    {
      id: 'COM-T15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.4 Instrumentos, fuentes de triangulación y advertencia metodológica',
      pagina: '18-19',
      contenido: `• Fuentes documentales y registros: DEIS/Seremi (defunciones), CESFAM/hospital (urgencias y derivaciones), SUSESO (licencias médicas), SAG (plaguicidas), Carabineros (armas y violencia), Plan Comunal de Salud, PLADECO y Estrategia Regional (metas y presupuesto ejecutado).
• Fuentes participativas y encuestas: escalas validadas de estigma, CASEN comunal (capital social), PAC comunal, SENDA; mapeo participativo basado en activos, paseo por el barrio, observación participante, Consejos Consultivos de Salud y consejos de desarrollo social.
• Informantes clave: dirigentes vecinales, líderes religiosos, docentes rurales, carabineros de puesto, agentes comunitarios, autoridades ancestrales indígenas (lonko, werken) y dirigentes gremiales (pescadores, agricultores).
• Análisis geoespacial y tamizaje: cruce territorial de tasas, ruralidad, pobreza, distancia y medios; C-SSRS (~5 min) y PHQ-9 ítem 9 siempre respaldados por ruta de derivación.
• Advertencia metodológica (Casant & Helbich, 2022): La mayoría de estudios sobre ruralidad y suicidio son ecológicos y transversales; faltan cohortes y casos-controles individuales. Usar la evidencia con rigor sin caer en falacia ecológica (convertir correlaciones territoriales en certezas individuales).`
    },
    {
      id: 'COM-T16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      titulo: '2.5 Los 15 sesgos y errores frecuentes en la lectura comunitaria',
      pagina: '19',
      contenido: `Errores críticos que invalidan o debilitan el diagnóstico territorial:
1. Usar promedios nacionales/regionales sin desagregar por comuna o sector (invisibiliza comunas rurales con tasas 3x mayores).
2. Reducir la ruralidad a «falta de acceso» omitiendo aislamiento social, medios letales y cultura local.
3. Confundir intento con muerte en zonas rurales (la ruralidad eleva muertes consumadas, no intentos; Barry et al., 2020).
4. Tratar el estigma como actitud individual en vez de norma estructural comunitaria.
5. No mapear medios letales locales modificables (armas, plaguicidas, puentes/alturas).
6. Diseñar talleres «paracaídas» sin participación ni anclaje en organizaciones locales.
7. Ignorar determinantes culturales en pueblos originarios (pérdida de territorio, lengua y cosmovisión).
8. Depender solo de datos de salud sin cruzar con educación, trabajo, vivienda y justicia.
9. Carecer de protocolo de postvención comunitaria ante contagio y duelo traumático.
10. Hacer diagnósticos centrados solo en déficit sin mapear activos comunitarios.
11. No desagregar estadísticas por etnia o pueblo originario.
12. Ignorar el impacto colectivo de crisis económicas sectoriales (pesca, minería, agricultura).
13. Omitir la conectividad vial y digital como determinante real de acceso y telemedicina.
14. No articular postvención comunitaria con protocolos de salud, educación y trabajo.
15. No presupuestar el plan en PLADECO o Plan Comunal (plan sin financiamiento es letra muerta).`
    },

    // ==================== CAPÍTULO 3 ====================
    {
      id: 'COM-T17',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.1–3.4 Diagnóstico comunitario, Ruralidad, Desigualdad territorial y Estigma',
      pagina: '19-20',
      contenido: `• 3.1 Diagnóstico comunitario del riesgo suicida: Proceso sistemático de identificación, análisis y priorización de factores territoriales, sociales, culturales y de servicios que configuran vulnerabilidad colectiva para orientar intervenciones intersectoriales. No es diagnóstico clínico agregado ni encuesta de opinión.
  - Frase modelo: «El diagnóstico comunitario no pregunta cuántos casos hay, sino por qué se concentran aquí y qué recursos tiene esta comunidad para responder.»
• 3.2 Ruralidad como determinante estructural: Residencia en baja densidad poblacional asociada a mayor mortalidad (RR 1,22; RR 1,41 hombres), mediada por aislamiento, medios letales, estigma y baja oferta. Opera sobre la letalidad del método y la probabilidad de que una crisis no sea interrumpida.
  - Frase modelo: «La ruralidad no es un paisaje: es un conjunto de condiciones que hacen que una crisis tenga menos probabilidades de ser interrumpida.»
• 3.3 Desigualdad territorial en salud mental: Diferencias sistemáticas e injustas entre territorios; en Chile, Aysén, Los Lagos, Magallanes y Los Ríos registran históricamente las mayores tasas juveniles (Araneda et al., 2021).
  - Frase modelo: «La desigualdad territorial no es un residuo del pasado: se reproduce en la distancia, en la espera y en la ausencia de servicios.»
• 3.4 Estigma comunitario del suicidio: Normas compartidas que desvalorizan, culpan a víctima/familia y sostienen silencio en lenguaje cotidiano, medios y redes.
  - Frase modelo: «Cuando la comunidad dice ‘era cuestión de tiempo’, está escribiendo la sentencia que impide que el siguiente pida ayuda.»`
    },
    {
      id: 'COM-T18',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.5–3.7 Acceso a medios letales, Brecha de servicios y Capital social',
      pagina: '20',
      contenido: `• 3.5 Acceso a medios letales en el territorio: Disponibilidad física y cultural de métodos letales en hogares y espacios públicos. Su restricción permite que la crisis aguda pase y la persona sea intervenida (OMS, 2025): retiro voluntario de armas, sustitución de plaguicidas tóxicos, barreras en puentes/alturas y resguardo de fármacos (MINSAL, 2025).
  - Frase modelo: «Restringir el acceso a un medio letal no quita la crisis, pero le quita a la crisis su desenlace más letal.»
• 3.6 Brecha de servicios en ruralidad: Diferencia entre necesidad y oferta real (cobertura, oportunidad, pertinencia cultural). Un servicio existente pero incompatible en horario o distancia (> 2 h) equivale a un servicio inexistente.
  - Frase modelo: «La brecha de servicios se mide en horas de viaje, en meses de espera y en puertas que no se abren cuando la persona finalmente llega.»
• 3.7 Capital social y cohesión como factor protector: Redes de confianza, reciprocidad y participación (organizaciones, líderes, espacios de encuentro) que facilitan detección temprana, apoyo mutuo y derivación. No reemplaza servicios, pero crea condiciones para que lleguen.
  - Frase modelo: «El capital social es el tejido que hace que una comunidad pueda detectar, acompañar y derivar antes de que la crisis sea irreversible.»`
    },
    {
      id: 'COM-T19',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.8–3.11 Pueblos originarios, Restricción de medios, Postvención y Multicausalidad',
      pagina: '20-21',
      contenido: `• 3.8 Determinantes culturales en pueblos originarios: Factores ligados a pérdida de territorio, idioma, cosmovisión y discriminación histórica. Las intervenciones deben ser co-diseñadas y lideradas por las comunidades («sanación comunitaria» como condición de pertinencia).
  - Frase modelo: «No se puede prevenir el suicidio en un pueblo originario sin preguntar qué se perdió, quién lo perdió y cómo se sana colectivamente.»
• 3.9 Restricción de medios a nivel comunitario: Intervención estructural con mayor evidencia de eficacia poblacional (entrega de armas, sustitución de plaguicidas, barreras físicas, resguardo domiciliario).
  - Frase modelo: «La restricción de medios es la intervención comunitaria que más vidas salva por unidad de esfuerzo, porque actúa sobre el momento de máxima letalidad.»
• 3.10 Postvención comunitaria: Acciones coordinadas tras un suicidio (apoyo a familia/cercanos, contención de contagio, comunicación responsable, activación de redes y tamizaje en pares). Previene el siguiente suicidio.
  - Frase modelo: «Después de un suicidio, la comunidad tiene dos opciones: mirar para otro lado o acompañar; la primera opción multiplica el riesgo, la segunda lo contiene.»
• 3.11 Multicausalidad territorial: Interacción de desempleo, consumo, estigma, medios, distancia y pérdida cultural en un territorio.
  - Frase modelo: «El suicidio en un territorio no tiene una causa: tiene una trama; el diagnóstico comunitario consiste en leer esa trama.»`
    },
    {
      id: 'COM-T20',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: '3.12–3.14 Vigilancia local, Modelo DAS (Gatekeepers) y Método Hanlon',
      pagina: '21-22',
      contenido: `• 3.12 Vigilancia epidemiológica local: Recolección, análisis y difusión oportuna de suicidios e intentos comunales/sectoriales desagregados por sexo, edad, método, sector y etnia, incluyendo urgencias por suicidalidad (que crecen más rápido que la mortalidad; SSMSO, 2025).
  - Frase modelo: «La vigilancia local es el sistema nervioso del diagnóstico comunitario: sin ella, la comunidad siente el dolor pero no sabe dónde duele.»
• 3.13 Modelo DAS y gatekeepers comunitarios: Metodología nacional MINSAL (**D**etectar señales, **A**compañar con primer apoyo, **D**erivar oportunamente resguardando seguridad). El gatekeeper no diagnostica ni trata: conecta a la persona con la red.
  - Frase modelo: «El gatekeeper no diagnostica ni trata: detecta, acompaña y asegura que la persona llegue viva al siguiente eslabón.»
• 3.14 Método Hanlon y priorización comunitaria: Ordena problemas según Magnitud (A), Gravedad (B), Eficacia de intervención (C) y Viabilidad/Factibilidad (D) [fórmula clásica: $(A + B) \\times C \\times D$], ponderando mortalidad, carga de intentos, concentración territorial y medios modificables.
  - Frase modelo: «El método Hanlon no decide por la comunidad: ordena las prioridades para que la comunidad y el equipo decidan con criterios explícitos.»`
    },
    {
      id: 'COM-T21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      titulo: 'Cierre — Articulación diagnóstica intersectorial (Clínica, Educativa y Laboral)',
      pagina: '22-23',
      contenido: `El diagnóstico comunitario es la base territorial que da sentido y factibilidad a las otras áreas:
• Área Clínica:
  - Punto de contacto: paciente de alto riesgo en su territorio; derivación y continuidad de cuidados.
  - Aporta lo comunitario: contexto territorial, red vecinal, barreras de acceso reales y vigilancia de contactos.
  - Necesita del otro: diagnóstico/tratamiento oportuno, protocolo de derivación bidireccional e información clínica para postvención.
• Área Educativa:
  - Punto de contacto: escuela rural o urbana como nodo comunitario; estudiantes y familias.
  - Aporta lo comunitario: mapeo de riesgo en entornos escolares, participación familiar, espacios seguros fuera de horario escolar y líderes estudiantiles.
  - Necesita del otro: detección temprana en aula, protocolo 24h MINSAL/MINEDUC, formación docente en modelo DAS y postvención escolar.
• Área Laboral:
  - Punto de contacto: trabajadores residentes en comunidades y condiciones laborales territoriales.
  - Aporta lo comunitario: vigilancia de factores laborales en población local, apoyo a familias y empresas como actores territoriales.
  - Necesita del otro: datos de licencias médicas y riesgos psicosociales (SUSESO), protocolos de empresa y derivación a red comunitaria.
• Frase síntesis: «Sin comunidad organizada, el protocolo 24h es un papel; sin clínica, la comunidad detecta pero no tiene a dónde derivar.»`
    }
  ],

  preguntas: [
    // ==================== APARTADO 1 (10 PREGUNTAS) ====================
    {
      id: 'COM-Q01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '2',
      subtema: 'Epidemiología de las Américas en población joven',
      dificultad: 'media',
      escenario: 'En una jornada regional de salud pública se analizan las tendencias de mortalidad por suicidio en las Américas reportadas por la OPS en 2026.',
      pregunta: '¿Qué tendencia registró la tasa de suicidio en personas de 10 a 24 años en las Américas durante las últimas dos décadas?',
      opciones: {
        A: 'Aumentó un treinta y ocho por ciento, con aceleración en niñas y entre diez y catorce años.',
        B: 'Disminuyó un diecisiete por ciento, concentrándose exclusivamente en varones adultos mayores de sesenta años.',
        C: 'Permaneció estable sin variaciones significativas respecto al promedio histórico de los países europeos.',
        D: 'Aumentó un cinco por ciento solo en zonas metropolitanas sin afectar a adolescentes menores de quince.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.1 y Dato 2; OPS, 2026): Las Américas son la única región OMS con incremento sostenido desde 2000; en 10–24 años (> 18.000 muertes en 2021) la tasa subió 38 % (vs. 17 % general), acelerándose en niñas y en 10–14 años.'
    },
    {
      id: 'COM-Q02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '2',
      subtema: 'Ruralidad: riesgo relativo de muerte vs. intentos',
      dificultad: 'media',
      escenario: 'Un equipo epidemiológico compara comunas rurales y urbanas en el sur de Chile para estimar dónde concentrar las medidas de restricción de medios letales.',
      pregunta: '¿Qué diferencia establece la evidencia internacional entre ruralidad, mortalidad por suicidio e intentos no fatales?',
      opciones: {
        A: 'Eleva intentos no fatales en mujeres rurales sin modificar las tasas de mortalidad consumada en hombres.',
        B: 'Eleva la mortalidad global uno coma veintidós veces y uno coma cuarenta y uno en hombres, sin elevar intentos.',
        C: 'Reduce la mortalidad por suicidio en zonas agrícolas debido al mayor apoyo comunitario tradicional existente.',
        D: 'Afecta por igual a hombres y mujeres tanto en mortalidad consumada como en consultas por ideación.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.1 y Dato 4; Barry et al., 2020): Vivir en zonas rurales se asocia a un riesgo de muerte por suicidio 1,22 veces mayor (RR 1,41 en hombres), sin diferencia en mujeres ni asociación con intentos no fatales.'
    },
    {
      id: 'COM-Q03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '2-3',
      subtema: 'Desigualdad territorial histórica en Chile',
      dificultad: 'media',
      escenario: 'Al planificar la distribución territorial de gestores de prevención del suicidio, el equipo revisa qué regiones chilenas presentan históricamente mayores tasas juveniles.',
      pregunta: '¿Qué grupo de regiones concentra históricamente las tasas más altas de suicidio en adolescentes y jóvenes en Chile?',
      opciones: {
        A: 'Regiones del norte grande como Arica y Parinacota, Tarapacá, Antofagasta y Atacama por minería.',
        B: 'Regiones de la zona central como Metropolitana, Valparaíso, O Higgins y Maule por densidad urbana.',
        C: 'Regiones australes de baja densidad poblacional como Aysén, Los Lagos, Magallanes y Los Ríos.',
        D: 'Regiones costeras centrales con alta actividad turística estacional y migración internacional reciente.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (1.1 y Dato 5; Araneda et al., 2021): En Chile, las tasas más altas de suicidio en adolescentes y jóvenes se registran históricamente en regiones australes de baja densidad poblacional: Aysén, Los Lagos, Magallanes y Los Ríos.'
    },
    {
      id: 'COM-Q04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '2-3',
      subtema: 'Determinantes sociales: CASEN 2024 y SENDA 2025',
      dificultad: 'alta',
      escenario: 'En un diagnóstico comunal se cruzan los indicadores nacionales de pobreza multidimensional (CASEN 2024) y de riesgo suicida asociado a dependencia de sustancias (SENDA).',
      pregunta: '¿Qué cifras exactas reportan CASEN 2024 para pobreza multidimensional y SENDA para riesgo suicida con dependencia?',
      opciones: {
        A: 'Pobreza multidimensional seis coma nueve por ciento y riesgo suicida de cuarenta y siete coma dos por ciento.',
        B: 'Pobreza multidimensional treinta y cuatro coma seis por ciento y riesgo suicida de diecinueve coma dos por ciento.',
        C: 'Pobreza multidimensional veintinueve coma tres por ciento y riesgo suicida de once coma cero por ciento.',
        D: 'Pobreza multidimensional diecisiete coma siete por ciento y riesgo suicida de treinta y dos coma uno por ciento.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (Datos 6 y 8): Según CASEN 2024, la pobreza multidimensional alcanzó 17,7 % (pobreza por ingresos 17,3 %, extrema 6,9 %, Gini 0,46); según SENDA, entre personas con dependencia de alcohol/drogas el riesgo suicida es 32,1 % vs. 19,2 % sin dependencia.'
    },
    {
      id: 'COM-Q05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '3',
      subtema: 'Estrategia Nacional 2025–2034 y modelo DAS de gatekeepers',
      dificultad: 'media',
      escenario: 'Un municipio capacita a dirigentes vecinales, docentes y funcionarios públicos como gatekeepers en el marco de la Estrategia Nacional 2025–2034.',
      pregunta: '¿Cuál es el alcance exacto de la metodología nacional DAS aplicada en la formación de gatekeepers?',
      opciones: {
        A: 'Detectar señales, acompañar con primer apoyo y derivar oportunamente sin diagnosticar ni tratar casos.',
        B: 'Diagnosticar trastornos depresivos, prescribir psicofármacos básicos y derivar solo en crisis extremas.',
        C: 'Detectar factores territoriales, aplicar psicoterapia breve comunitaria y otorgar altas ambulatorias.',
        D: 'Derivar administrativamente mediante formularios escritos sin intervenir ni conversar con la persona.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (Dato 12) y Cap. 3 (3.13): El modelo DAS —Detectar, Acompañar, Derivar— capacita a actores comunitarios (> 3.200 en 13 regiones; MINSAL, 2026) para detectar señales, brindar primer apoyo y facilitar derivación oportuna; el gatekeeper no diagnostica ni trata.'
    },
    {
      id: 'COM-Q06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '4-5',
      subtema: 'Protocolo de diagnóstico comunitario en nueve pasos',
      dificultad: 'media',
      escenario: 'Tras delimitar el territorio y revisar los datos secundarios de DEIS, CESFAM y SENDA, un equipo territorial se prepara para ejecutar el Paso 3 del protocolo.',
      pregunta: '¿Qué técnicas participativas corresponden específicamente al Paso 3 de salir al territorio y escuchar a la comunidad?',
      opciones: {
        A: 'Aplicación masiva de escalas psiquiátricas clínicas en urgencias hospitalarias sin consulta vecinal.',
        B: 'Paseo por el barrio, entrevistas a informantes clave, grupos focales y mapeo participativo de activos.',
        C: 'Cálculo exclusivo del índice de Gini comunal mediante planillas estadísticas sin trabajo en terreno.',
        D: 'Redacción unilateral del presupuesto municipal en oficina antes de convocar a organizaciones locales.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.3, Paso 3): Salir al territorio y escuchar a la comunidad combina paseo por el barrio/observación participante, entrevistas a informantes clave, grupos focales y mapeo participativo de activos y riesgos.'
    },
    {
      id: 'COM-Q07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '7-9',
      subtema: 'Viñeta 1 (VIN-COM-001): Comuna rural de Los Lagos',
      dificultad: 'alta',
      escenario: 'En una comuna rural de Los Lagos sin psicólogo ni psiquiatra, tres hombres agricultores/temporeros fallecieron por suicidio con acceso domiciliario a armas inscritas y plaguicidas.',
      pregunta: '¿Qué combinación de hipótesis de riesgo y medidas prioritarias corresponde según la resolución del caso?',
      opciones: {
        A: 'Riesgo bajo; mantener talleres informativos anuales sin intervenir sobre armas ni plaguicidas agrícolas.',
        B: 'Riesgo moderado; esperar la contratación de un psiquiatra presencial antes de iniciar acciones locales.',
        C: 'Riesgo alto; instalar protocolo CESFAM, telemedicina, gatekeepers DAS y restringir plaguicidas y armas.',
        D: 'Riesgo crítico; cerrar las escuelas rurales y trasladar a todas las familias hacia la capital regional.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (1.6, VIN-COM-001): Riesgo comunitario alto por ruralidad (RR 1,41 en hombres), acceso a medios letales, estigma («qué dirán los vecinos») y brecha de servicios; exige protocolo CESFAM, telemedicina, DAS, restricción de plaguicidas/armas y postvención.'
    },
    {
      id: 'COM-Q08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '9-11',
      subtema: 'Viñeta 2 (VIN-COM-002): Barrio periférico urbano',
      dificultad: 'alta',
      escenario: 'Un barrio periférico urbano presenta tres suicidios de jóvenes desempleados con consumo de alcohol y pasta base, CESFAM a 45 minutos y estigma vecinal («era cuestión de tiempo»).',
      pregunta: '¿Por qué los talleres municipales mensuales de dos horas fracasaron y qué acción territorial los reemplaza?',
      opciones: {
        A: 'Fracasaron por exceso de presupuesto; deben sustituirse por charlas magistrales en horarios laborales.',
        B: 'Fracasaron por desinterés juvenil innato; deben suspenderse todas las actividades comunitarias del sector.',
        C: 'Fracasaron por falta de médicos especialistas; deben derivarse todos los jóvenes a hospitalización cerrada.',
        D: 'Fracasaron por falta de pertinencia y barreras horarias; abrir centro comunitario extendido y articular redes.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (1.6, VIN-COM-002): Los talleres «paracaídas» sin anclaje fracasan (asistencia de 4 personas); se requiere abrir centro comunitario con horario extendido, articular iglesias con CESFAM, capacitar madres/dirigentes en DAS y recuperar espacios seguros.'
    },
    {
      id: 'COM-Q09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '11-13',
      subtema: 'Viñeta 3 (VIN-COM-003): Comuna austral y pueblos originarios',
      dificultad: 'alta',
      escenario: 'Una comuna de Aysén con 95 % de ruralidad, 40 % de población mapuche-huilliche, tasa 2,3 veces el promedio nacional y un solo psiquiatra regional enfrenta crisis pesquera y 18 suicidios.',
      pregunta: '¿Qué nivel de riesgo se formula y qué condición exige la intervención con comunidades mapuche-huilliche?',
      opciones: {
        A: 'Riesgo crítico; co-diseñar con pueblos originarios un plan culturalmente pertinente de sanación comunitaria.',
        B: 'Riesgo alto; aplicar protocolos clínicos estandarizados urbanos sin incorporar autoridades ancestrales.',
        C: 'Riesgo moderado-alto; postergar acciones hasta que mejore la captura de la pesca artesanal regional.',
        D: 'Riesgo bajo; delegar toda la respuesta exclusivamente a las escuelas rurales multigrado sin presupuesto.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.6, VIN-COM-003): Riesgo crítico por desigualdad territorial histórica, ruralidad extrema, 89 % acceso a medios letales y brecha de servicios; la pérdida de territorio, cultura y lengua exige co-diseñar planes culturalmente pertinentes.'
    },
    {
      id: 'COM-Q10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y comunitaria',
      pagina: '13-15',
      subtema: 'Viñeta 4 (VIN-COM-004): Escuela como nodo comunitario',
      dificultad: 'alta',
      escenario: 'Un liceo municipal activa el protocolo 24h tras el intento de una estudiante de 16 años víctima de ciberacoso, pero la primera cita en COSAM demora tres semanas sin coordinación efectiva.',
      pregunta: '¿Qué falla crítica identifica el diagnóstico comunitario en la operación del protocolo escolar 24h?',
      opciones: {
        A: 'La activación temprana del protocolo por la psicóloga escolar generó alarma innecesaria en los pares.',
        B: 'Sin coordinación clínica efectiva ni capacidad de respuesta del COSAM, la derivación es un trámite sin continuidad.',
        C: 'El centro de estudiantes debe abstenerse de participar para evitar cualquier conversación sobre salud mental.',
        D: 'La espera de tres semanas en COSAM resulta adecuada siempre que los docentes dicten charlas masivas.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.6, VIN-COM-004): El protocolo 24h existe, pero sin coordinación clínica efectiva ni respuesta oportuna del COSAM (gap de 3 semanas) la derivación carece de continuidad; requiere enlace formalizado COSAM-escuela, DAS docente y Plan de Seguridad.'
    },

    // ==================== APARTADO 2 (10 PREGUNTAS) ====================
    {
      id: 'COM-Q11',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '15-16',
      subtema: 'Principio metodológico: datos administrativos vs. participativos',
      dificultad: 'media',
      escenario: 'Un equipo comunal propone elaborar el diagnóstico de riesgo suicida utilizando únicamente estadísticas de defunción del DEIS y egresos hospitalarios.',
      pregunta: '¿Por qué es metodológicamente insuficiente construir el diagnóstico comunitario solo con registros administrativos?',
      opciones: {
        A: 'Porque los registros del DEIS carecen de validez legal para fundamentar planes comunales de salud.',
        B: 'Porque las estadísticas hospitalarias sobreestiman siempre los intentos no fatales en zonas rurales.',
        C: 'Porque no capturan intentos sin consulta, desesperanza silenciosa ni los recursos propios de la comunidad.',
        D: 'Porque la Estrategia Nacional prohíbe cruzar datos epidemiológicos con entrevistas a líderes vecinales.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.1): Los registros administrativos son necesarios pero insuficientes: no capturan intentos no fatales que no llegan al sistema, desesperanza no verbalizada ni activos comunitarios; deben triangularse con metodologías participativas.'
    },
    {
      id: 'COM-Q12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '16-17',
      subtema: 'Lista de chequeo de siete áreas y regla operativa',
      dificultad: 'media',
      escenario: 'Al revisar un informe diagnóstico comunal, se observa que no incluye el censo de armas ni el registro SAG de plaguicidas agrícolas de alta toxicidad.',
      pregunta: '¿Qué establece la regla operativa del manual frente a la ausencia de documentación en una de las siete áreas?',
      opciones: {
        A: 'Considerar la ausencia como un vacío neutro que demuestra bajo riesgo ambiental en la comuna.',
        B: 'Aprobar el informe técnico dejando el mapeo de medios letales para una eventual evaluación futura.',
        C: 'Sustituir el mapeo de medios letales por una encuesta de satisfacción usuaria en el CESFAM.',
        D: 'Declarar el diagnóstico incompleto y no cerrarlo sin activar una fuente que complete el dato.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.2): Si cualquiera de las 7 áreas (datos locales, mapeo de medios, capacidad real, estigma, recursos, enfoque diferencial, postvención) no está documentada, el diagnóstico es incompleto y la ausencia de dato es hallazgo de debilidad en vigilancia.'
    },
    {
      id: 'COM-Q13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '17-18',
      subtema: 'Criterios diferenciales de nivel de riesgo territorial',
      dificultad: 'alta',
      escenario: 'Un territorio presenta tasas de suicidio de dos coma cinco veces el promedio nacional, pérdida cultural en pueblos originarios y una oferta mínima de salud mental.',
      pregunta: '¿En qué nivel de riesgo comunitario clasifica la guía metodológica esta configuración territorial?',
      opciones: {
        A: 'Riesgo crítico por desigualdad territorial histórica, pérdida cultural y oferta mínima de servicios.',
        B: 'Riesgo moderado-alto atribuible exclusivamente a normas de silencio comunitario y vergüenza familiar.',
        C: 'Riesgo bajo-moderado compensado automáticamente si existe una mesa intersectorial sin presupuesto.',
        D: 'Riesgo alto estándar equivalente a cualquier barrio urbano con listas de espera de tres semanas.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.3): El riesgo por desigualdad territorial histórica (tasas 2–3x promedio nacional, pueblos originarios con pérdida cultural y oferta mínima) se clasifica como CRÍTICO (Araneda et al., 2021).'
    },
    {
      id: 'COM-Q14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '17-18',
      subtema: 'Regla condicional sobre mesa intersectorial sin financiamiento',
      dificultad: 'media',
      escenario: 'Una municipalidad exhibe actas de constitución de una mesa intersectorial de prevención del suicidio, pero sin presupuesto asignado ni responsables operativos.',
      pregunta: '¿Qué conclusión establece la regla condicional «si ocurre X, entonces Y» ante esta situación?',
      opciones: {
        A: 'La existencia formal de la mesa reduce por sí sola el riesgo comunitario a nivel bajo.',
        B: 'La capacidad protectora es puramente nominal y no reduce el riesgo real del territorio.',
        C: 'El presupuesto municipal es prescindible cuando participan representantes de salud y educación.',
        D: 'La mesa debe disolverse de inmediato para concentrar recursos solo en atención hospitalaria.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.3): «Si existe mesa intersectorial pero sin presupuesto ni responsable, entonces la capacidad protectora es nominal y no reduce el riesgo real.»'
    },
    {
      id: 'COM-Q15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '17-18',
      subtema: 'Regla condicional sobre vigilancia de intentos no fatales',
      dificultad: 'alta',
      escenario: 'Una comuna dispone únicamente de cifras de mortalidad por suicidio del DEIS, pero carece de registro desagregado de atenciones por intentos no fatales.',
      pregunta: '¿Qué indica la regla condicional respecto a diseñar intervenciones sin vigilancia local de intentos?',
      opciones: {
        A: 'Permite focalizar recursos con precisión porque las muertes reflejan linealmente todos los intentos.',
        B: 'Autoriza omitir el tamizaje comunitario en escuelas y centros de atención primaria del sector.',
        C: 'El diagnóstico está ciego a gran parte del fenómeno y debe instalarse vigilancia antes de intervenir.',
        D: 'Demuestra que los intentos no fatales son estadísticamente irrelevantes en comunas pequeñas.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.3): «Si una comuna no tiene registro desagregado de intentos no fatales, entonces el diagnóstico está ciego a la mayor parte del fenómeno y debe instalarse un sistema de vigilancia local antes de diseñar intervenciones.»'
    },
    {
      id: 'COM-Q16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '18-19',
      subtema: 'Advertencia metodológica sobre estudios ecológicos (falacia ecológica)',
      dificultad: 'alta',
      escenario: 'Al presentar datos de ruralidad y suicidio, un profesional afirma que cualquier habitante rural individual tiene certeza causal de presentar conducta suicida.',
      pregunta: '¿Qué advertencia metodológica formula el manual respecto a la evidencia disponible sobre ruralidad y suicidio?',
      opciones: {
        A: 'Los estudios disponibles son ensayos clínicos aleatorizados que prueban causalidad individual directa.',
        B: 'Las correlaciones territoriales sustituyen la evaluación clínica individual en todos los casos rurales.',
        C: 'La evidencia ecológica permite predecir con exactitud qué persona realizará un intento en el mes.',
        D: 'La mayoría de estudios son ecológicos y transversales; no deben convertirse correlaciones en certezas individuales.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.4; Casant & Helbich, 2022): La mayoría de estudios sobre ruralidad y suicidio son ecológicos y transversales; se requieren cohortes y casos-controles individuales, por lo que no deben convertirse correlaciones territoriales en certezas individuales.'
    },
    {
      id: 'COM-Q17',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '18-19',
      subtema: 'Fuentes institucionales de información territorial',
      dificultad: 'media',
      escenario: 'Para mapear plaguicidas de alta toxicidad, armas inscritas y licencias médicas por salud mental en una comuna, el equipo debe solicitar registros sectoriales.',
      pregunta: '¿Qué organismos proveen respectivamente esos tres registros administrativos en Chile según el manual?',
      opciones: {
        A: 'Servicio Agrícola y Ganadero para plaguicidas, Carabineros para armas y SUSESO para licencias médicas.',
        B: 'DEIS para plaguicidas agrícolas, SENDA para armas inscritas y CASEN para licencias médicas.',
        C: 'CONADI para plaguicidas agrícolas, MINEDUC para armas inscritas y Seremi para licencias médicas.',
        D: 'PLADECO para plaguicidas agrícolas, COSAM para armas inscritas y FONASA para licencias médicas.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.4) y Cap. 1 (Paso 2): Registros SAG (plaguicidas de alta toxicidad), registros de Carabineros (armas y procedimientos por violencia) y SUSESO (licencias médicas).'
    },
    {
      id: 'COM-Q18',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '19',
      subtema: 'Sesgos frecuentes: promedios regionales y falacia de «falta de acceso»',
      dificultad: 'media',
      escenario: 'Un servicio de salud descarta intervenir en una comuna rural aislada porque la tasa promedio regional se mantiene dentro del rango nacional esperado.',
      pregunta: '¿Qué dos errores típicos del listado de quince sesgos comete este razonamiento?',
      opciones: {
        A: 'Mapear activos comunitarios en exceso y desagregar estadísticas por grupo etario y pueblo originario.',
        B: 'Usar promedios regionales que ocultan bolsas de riesgo e ignorar la ruralidad como factor independiente.',
        C: 'Priorizar la restricción de medios letales y articular postvención con educación y trabajo.',
        D: 'Evaluar crisis económicas sectoriales y presupuestar acciones preventivas dentro del PLADECO.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.5, errores 1 y 2): Usar tasas regionales sin desagregar oculta bolsas de alto riesgo (comunas con tasas 3x superiores), e ignorar la ruralidad como factor independiente omite aislamiento, medios letales y cultura local.'
    },
    {
      id: 'COM-Q19',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '19',
      subtema: 'Sesgos frecuentes: diagnóstico centrado solo en déficit y talleres paracaídas',
      dificultad: 'media',
      escenario: 'Una consultora externa diseña un ciclo de charlas estándar sin consultar a las juntas de vecinos ni inventariar las organizaciones sociales existentes en el barrio.',
      pregunta: '¿Qué errores metodológicos de lectura comunitaria ejemplifica esta intervención externa?',
      opciones: {
        A: 'Sobrevalorar el capital social local y transferir todo el presupuesto municipal a dirigentes vecinales.',
        B: 'Realizar análisis geoespacial detallado y aplicar tamizaje C-SSRS con ruta de derivación efectiva.',
        C: 'Diseñar intervenciones sin participación comunitaria y omitir el mapeo de activos comunitarios existentes.',
        D: 'Integrar postvención comunitaria con protocolos escolares y vigilancia epidemiológica desagregada.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.5, errores 6 y 10): Diseñar intervenciones sin participación comunitaria (talleres «paracaídas» sin anclaje local) y no mapear activos comunitarios (diagnóstico basado solo en déficit que ignora recursos existentes).'
    },
    {
      id: 'COM-Q20',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico comunitario',
      pagina: '19',
      subtema: 'Sesgos frecuentes: conectividad vial/digital y crisis sectoriales',
      dificultad: 'alta',
      escenario: 'En una comuna costera afectada por la caída de la pesca artesanal y cortes invernales de caminos de ripio, se propone telemedicina sin evaluar internet ni economía local.',
      pregunta: '¿Qué determinantes advierte el manual que suelen omitirse en este tipo de planificación territorial?',
      opciones: {
        A: 'Exclusivamente la prevalencia de trastornos psicóticos agudos en población urbana metropolitana.',
        B: 'Únicamente la cobertura de vacunación escolar y el número de farmacias privadas céntricas.',
        C: 'Solo la percepción individual de satisfacción laboral en funcionarios públicos del nivel central.',
        D: 'El impacto colectivo de crisis económicas sectoriales y la conectividad vial y digital como acceso.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.5, errores 12 y 13): No evaluar el impacto de crisis económicas sectoriales (pesca, minería, agricultura) en la salud mental colectiva y no considerar la conectividad digital y vial como determinante real de acceso y telemedicina.'
    },

    // ==================== APARTADO 3 (10 PREGUNTAS) ====================
    {
      id: 'COM-Q21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '19-20',
      subtema: 'Conceptualización del diagnóstico comunitario del riesgo suicida',
      dificultad: 'media',
      escenario: 'Durante una inducción profesional, un colega define el diagnóstico comunitario simplemente como «la suma estadística de las fichas clínicas atendidas en el CESFAM».',
      pregunta: '¿Cómo se define con precisión el diagnóstico comunitario del riesgo suicida en el marco conceptual?',
      opciones: {
        A: 'Proceso sistemático que analiza factores territoriales, sociales, culturales y de servicios para acción intersectorial.',
        B: 'Sumatoria agregada de diagnósticos psiquiátricos individuales atendidos en urgencias durante un semestre.',
        C: 'Encuesta de opinión pública aplicada por teléfono para medir popularidad de programas municipales.',
        D: 'Registro administrativo pasivo de defunciones emitido anualmente sin participación de actores locales.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.1): Es un proceso sistemático de identificación, análisis y priorización de factores territoriales, sociales, culturales y de servicios que configuran la vulnerabilidad colectiva en un territorio para orientar intervenciones intersectoriales; no es un diagnóstico clínico agregado ni una encuesta de opinión.'
    },
    {
      id: 'COM-Q22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '20',
      subtema: 'Mecanismo explicativo de la ruralidad como determinante',
      dificultad: 'alta',
      escenario: 'Un investigador pregunta por qué la ruralidad incrementa las muertes consumadas por suicidio sin aumentar proporcionalmente las tasas de intentos no fatales.',
      pregunta: '¿Sobre qué dos dimensiones opera la ruralidad para transformar crisis en muertes consumadas?',
      opciones: {
        A: 'Sobre la predisposición genética familiar y sobre la mayor cobertura de psicoterapia ambulatoria.',
        B: 'Sobre la letalidad del método disponible y sobre la menor probabilidad de interrumpir la crisis.',
        C: 'Sobre el aumento de consultas espontáneas en urgencias y sobre la sobreoferta de especialistas.',
        D: 'Sobre la reducción del estigma vecinal y sobre la mayor densidad de transporte público nocturno.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.2): La ruralidad opera tanto en la letalidad del método (armas, plaguicidas) como en la probabilidad de que una crisis se convierta en muerte al tener menos probabilidades de ser interrumpida por distancia, aislamiento y falta de servicios.'
    },
    {
      id: 'COM-Q23',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '20',
      subtema: 'Restricción de medios letales en el territorio',
      dificultad: 'media',
      escenario: 'Un dirigente comunitario cuestiona el retiro de plaguicidas tóxicos y armas argumentando que «quien quiere morir buscará de todas formas otra manera de hacerlo».',
      pregunta: '¿Cuál es el fundamento empírico de la restricción de medios letales según la OMS y el manual?',
      opciones: {
        A: 'Elimina permanentemente todo malestar emocional sin requerir acompañamiento clínico ni redes de apoyo.',
        B: 'Sustituye por completo la necesidad de atención psicológica y farmacológica en personas con depresión.',
        C: 'Permite que la crisis aguda pase sin desenlace fatal y abre tiempo para que la persona sea intervenida.',
        D: 'Resulta eficaz únicamente cuando se aplica en grandes capitales con alta densidad hospitalaria.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.5 y 3.9; OMS, 2025): Restringir el acceso a medios letales (armas, plaguicidas, barreras en puentes/alturas, fármacos) no quita la crisis, pero le quita su desenlace más letal, permitiendo que la crisis aguda pase y la persona sea intervenida.'
    },
    {
      id: 'COM-Q24',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '20',
      subtema: 'Brecha de servicios por diseño e inaccesibilidad',
      dificultad: 'media',
      escenario: 'Una comuna cuenta con un box de atención psicológica en el CESFAM, pero funciona solo de lunes a viernes hasta las 16:00 horas y queda a dos horas de viaje.',
      pregunta: '¿Cómo conceptualiza el manual la brecha de servicios cuando un dispositivo existe pero es inaccesible?',
      opciones: {
        A: 'Como cobertura plena garantizada porque la existencia física del box satisface el estándar sanitario.',
        B: 'Como responsabilidad exclusiva de los usuarios por no reorganizar sus jornadas laborales para asistir.',
        C: 'Como indicador de sobreoferta asistencial que justifica reducir las horas profesionales contratadas.',
        D: 'Como brecha de oportunidad y diseño que equivale en la práctica a un servicio inexistente para el usuario.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.6): La brecha no es solo de recursos sino de diseño: un servicio que existe pero es inaccesible en horario, distancia (> 2 h) o pertinencia cultural equivale, para la persona, a un servicio inexistente.'
    },
    {
      id: 'COM-Q25',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '20',
      subtema: 'Capital social y cohesión comunitaria',
      dificultad: 'media',
      escenario: 'Un equipo propone delegar la atención clínica de personas en crisis suicida exclusivamente a las juntas de vecinos aprovechando su alto capital social.',
      pregunta: '¿Cuál es el alcance real y el límite del capital social como factor protector comunitario?',
      opciones: {
        A: 'No reemplaza a los servicios de salud, pero crea redes de confianza que detectan, acompañan y derivan.',
        B: 'Sustituye íntegramente a los equipos de salud mental cuando existen organizaciones vecinales consolidadas.',
        C: 'Opera únicamente como indicador estadístico sin utilidad práctica en la prevención territorial.',
        D: 'Incrementa el estigma comunitario al exponer los problemas familiares dentro de las organizaciones.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.7): El capital social (redes de confianza, reciprocidad y participación) no reemplaza a los servicios, pero crea las condiciones para que los servicios lleguen y la comunidad detecte, acompañe y derive.'
    },
    {
      id: 'COM-Q26',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '20-21',
      subtema: 'Determinantes culturales y co-diseño en pueblos originarios',
      dificultad: 'alta',
      escenario: 'En un territorio con alta presencia indígena, el equipo de salud pretende implementar un programa preventivo diseñado íntegramente en el nivel central sin consulta previa.',
      pregunta: '¿Por qué el co-diseño con las comunidades indígenas es una condición metodológica y no un simple complemento?',
      opciones: {
        A: 'Porque las leyes municipales exigen firmas protocolares antes de imprimir afiches informativos.',
        B: 'Porque la pérdida territorial, lingüística y cosmológica requiere sanación comunitaria pertinente y eficaz.',
        C: 'Porque los pueblos originarios rechazan por principio cualquier coordinación con establecimientos de salud.',
        D: 'Porque los determinantes culturales solo influyen en indicadores educativos sin relación con salud mental.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.8): La pérdida de territorio, idioma, cosmovisión y prácticas de sanación colectiva son determinantes específicos; la «sanación comunitaria» co-diseñada y liderada por las comunidades es condición de pertinencia y eficacia.'
    },
    {
      id: 'COM-Q27',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '21',
      subtema: 'Postvención comunitaria y prevención del contagio',
      dificultad: 'media',
      escenario: 'Tras el suicidio de un joven en una localidad pequeña, las autoridades deciden guardar silencio absoluto para «no remover el dolor de la comunidad».',
      pregunta: '¿Qué consecuencia advierte el marco conceptual de postvención frente a la omisión comunitaria tras un suicidio?',
      opciones: {
        A: 'Protege naturalmente a los pares al evitar que recuerden el fallecimiento ocurrido en el sector.',
        B: 'Reduce los costos operativos del sistema de salud sin generar efectos secundarios en los cercanos.',
        C: 'Multiplica el riesgo en contactos cercanos por duelo traumático no atendido y posible contagio.',
        D: 'Acelera la resiliencia colectiva espontánea dentro de las primeras cuarenta y ocho horas.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.10): La postvención no es cortesía sino prevención del siguiente suicidio; mirar para otro lado multiplica el riesgo por duelo no atendido y contagio, mientras acompañar coordinadamente lo contiene.'
    },
    {
      id: 'COM-Q28',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '21',
      subtema: 'Vigilancia epidemiológica local y urgencias por suicidalidad',
      dificultad: 'alta',
      escenario: 'Un municipio concluye que el problema está controlado porque las defunciones anuales se mantuvieron estables, sin revisar las atenciones de urgencia por ideación o intento.',
      pregunta: '¿Qué demuestra la evidencia del SSMSO (2025) sobre la relación entre mortalidad y demanda de urgencia?',
      opciones: {
        A: 'Las urgencias por suicidalidad disminuyen siempre en la misma proporción que las tasas de mortalidad.',
        B: 'Las consultas de urgencia solo aumentan cuando se eliminan los protocolos de tamizaje en CESFAM.',
        C: 'La vigilancia epidemiológica local debe registrar exclusivamente fallecimientos confirmados por autopsia.',
        D: 'Las urgencias por suicidalidad pueden crecer casi treinta por ciento aun cuando la mortalidad no suba.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.12) y Cap. 1 (1.1; SSMSO, 2025): En 2025 el SSMSO registró 3.629 urgencias por suicidalidad (+29,3 % respecto a 2024) y 108 suicidios, demostrando que la demanda asistencial crece incluso cuando la mortalidad se mantiene o desciende.'
    },
    {
      id: 'COM-Q29',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '21-22',
      subtema: 'Método Hanlon: criterios y ponderación en suicidio',
      dificultad: 'alta',
      escenario: 'Un consejo comunal de salud utiliza el método Hanlon para decidir entre financiar un programa de prevención del suicidio o campañas generales de higiene bucal.',
      pregunta: '¿Qué criterios evalúa el método Hanlon y qué elementos específicos pondera en el caso del suicidio?',
      opciones: {
        A: 'Magnitud, gravedad, eficacia y viabilidad, ponderando mortalidad, intentos, concentración y medios modificables.',
        B: 'Antigüedad del plan, popularidad política, costo hospitalario y número de especialistas disponibles.',
        C: 'Densidad urbana, nivel educacional, cobertura televisiva y opinión espontánea de encuestados.',
        D: 'Exclusivamente la tasa de mortalidad histórica sin considerar carga de intentos ni medios letales.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.14): El método Hanlon combina magnitud, gravedad, eficacia de la intervención y viabilidad de implementación; en suicidio pondera no solo mortalidad, sino carga de intentos, concentración territorial y existencia de medios letales modificables.'
    },
    {
      id: 'COM-Q30',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual del diagnóstico comunitario',
      pagina: '22-23',
      subtema: 'Articulación diagnóstica entre Área Comunitaria y Área Educativa',
      dificultad: 'alta',
      escenario: 'Una escuela rural funciona como nodo comunitario y busca coordinar acciones preventivas con la red territorial y vecinal del sector.',
      pregunta: '¿Qué aporta específicamente el ámbito comunitario y qué requiere del ámbito educativo en esta articulación?',
      opciones: {
        A: 'Lo comunitario dicta clases curriculares y lo educativo administra presupuesto municipal de salud.',
        B: 'Lo comunitario mapea riesgos y espacios seguros fuera de aula; lo educativo aplica protocolo 24h y DAS.',
        C: 'Lo comunitario realiza psicoterapia individual escolar y lo educativo censa armas inscritas en domicilios.',
        D: 'Lo comunitario emite licencias médicas docentes y lo educativo gestiona telemedicina psiquiátrica rural.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (Cierre — Tabla de articulación): Lo comunitario aporta mapeo de riesgo en entornos escolares, participación de familias, espacios seguros fuera de horario escolar y líderes estudiantiles; de lo educativo necesita detección temprana en aula, protocolo 24h MINSAL/MINEDUC, formación docente en modelo DAS y postvención escolar.'
    }
  ],

  verificacion: [
    { pagina: '2', tarjetas: ['COM-T01', 'COM-T02'] },
    { pagina: '2-3', tarjetas: ['COM-T02'] },
    { pagina: '3', tarjetas: ['COM-T03'] },
    { pagina: '4', tarjetas: ['COM-T04'] },
    { pagina: '4-5', tarjetas: ['COM-T05'] },
    { pagina: '5-6', tarjetas: ['COM-T06'] },
    { pagina: '6-7', tarjetas: ['COM-T07'] },
    { pagina: '7-9', tarjetas: ['COM-T08'] },
    { pagina: '9-11', tarjetas: ['COM-T09'] },
    { pagina: '11-13', tarjetas: ['COM-T10'] },
    { pagina: '13-15', tarjetas: ['COM-T11'] },
    { pagina: '15-16', tarjetas: ['COM-T12'] },
    { pagina: '16-17', tarjetas: ['COM-T13'] },
    { pagina: '17-18', tarjetas: ['COM-T14'] },
    { pagina: '18-19', tarjetas: ['COM-T15'] },
    { pagina: '19', tarjetas: ['COM-T16'] },
    { pagina: '19-20', tarjetas: ['COM-T17'] },
    { pagina: '20', tarjetas: ['COM-T17', 'COM-T18'] },
    { pagina: '20-21', tarjetas: ['COM-T19'] },
    { pagina: '21-22', tarjetas: ['COM-T20'] },
    { pagina: '22-23', tarjetas: ['COM-T21'] }
  ]
};
