// data/estudio_clinica.js
// Material de estudio guiado — Área Clínica (MIC-II)
// Fuente: ME_MIC-2_Clinica-v2.pdf / Clinica.md
// Estructura compatible con app.js → loadStudyArea('clinico')
// Páginas 1–10: paginación exacta del PDF entregado.
// Páginas 11 en adelante: numeración continuada según el orden del documento.

export const estudioClinica = {
  titulo: 'Material de Estudio — Diagnóstico de Riesgo Suicida en el Ámbito Clínico',
  area: 'clinico',
  fuente: 'ME_MIC-2_Clinica-v2.pdf',
  tarjetas: [
    {
      id: 'CLIN-T01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: 'Portada y temática general',
      pagina: '1',
      contenido: `UNIVERSIDAD DE TALCA — Facultad de Psicología | Escuela de Psicología
Módulo de Integración de Competencias II (MIC II) — Cohorte 2027
Material de estudio: DIAGNÓSTICO — ÁREA CLÍNICA
Temática general: «¿Qué nos dice el suicidio sobre cómo vivimos?»
Enfoque: Evaluación del riesgo suicida, factores clínicos y continuidad de la atención.
Contenido: base epidemiológica, datos clave y protocolo de lectura clínica en diez pasos; cuatro viñetas clínicas; guía metodológica de evaluación; marco conceptual en 15 ejes, manejo farmacológico, continuidad y articulación entre áreas.
Uso exclusivamente académico.`
    },
    {
      id: 'CLIN-T02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.1 Magnitud mundial y modelos explicativos',
      pagina: '2',
      contenido: `• Más de 720.000 personas mueren por suicidio cada año; es la tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
• Fenómeno multicausal: convergen dimensiones biológicas, psicológicas, sociales y culturales.
• Durkheim (1897): el debilitamiento de los lazos de integración y regulación social incide en su ocurrencia.
• Joiner (2005): lo explica a partir de la pertenencia frustrada y la percepción de ser una carga para otros.`
    },
    {
      id: 'CLIN-T03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.1 Américas y Chile',
      pagina: '2',
      contenido: `• Las Américas son la única región de la OMS donde la mortalidad por suicidio ha registrado un incremento sostenido desde el año 2000; supera las 100.000 muertes anuales (OPS, 2025).
• Chile 2024: 1.984 suicidios; tasa cercana a 10,5 por 100.000 habitantes; cifra superior a la de homicidios.
• Cuatro de cada cinco casos corresponden a hombres; las personas mayores concentran las tasas más altas (BBC News Mundo, 2025).`
    },
    {
      id: 'CLIN-T04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.1 Estrategia Nacional para la Prevención del Suicidio 2025–2034',
      pagina: '2',
      contenido: `• Organiza la respuesta del sistema en tres pilares: gobernanza y coordinación intersectorial; toma de decisiones informada por la evidencia; equidad e inclusión.
• Seis componentes de intervención: prevención comunitaria, reducción de medios, comunicación segura, sistema de ayuda en crisis, continuidad de cuidados y postvención (MINSAL).
• La continuidad de cuidados debe garantizar atención oportuna, seguimiento constante y apoyo en la recuperación.
• La articulación entre servicios de salud y apoyos no especializados es condición para que las intervenciones funcionen.`
    },
    {
      id: 'CLIN-T05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.1 Factores de riesgo centrales y brechas del sistema',
      pagina: '2-3',
      contenido: `• Tres factores de riesgo centrales: depresión, consumo problemático de sustancias e intentos previos de suicidio.
• 17,4 % de los adultos chilenos ha presentado ideación suicida alguna vez; la depresión es el principal factor asociado.
• En pacientes depresivos de atención secundaria, un intento previo multiplica aproximadamente trece veces la probabilidad de reintento (Salvo et al., 2019).
• Solo el 38,5 % de las personas diagnosticadas con trastorno mental recibe algún tipo de atención en salud mental (Vicente et al., 2016).
• Cerca del 45 % de quienes mueren por suicidio consultaron en atención primaria durante el mes previo (Luoma et al., 2002).
• El riesgo es máximo en los tres meses posteriores al alta psiquiátrica; en personas mayores hospitalizadas en Chile, cerca de una de cada cinco reiteró el intento tras el egreso (Salvo et al., 2025).`
    },
    {
      id: 'CLIN-T06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.1 Guía Clínica AUGE de Depresión (MINSAL, 2013)',
      pagina: '3',
      contenido: `• Evaluar el riesgo suicida en todo paciente con depresión de forma periódica.
• El paciente depresivo que ha realizado un intento suicida debe ser evaluado por especialista e ingresado a tratamiento por depresión en el período entre el intento y dicha evaluación psiquiátrica.
• Criterios para hospitalización: alto grado de letalidad en un intento, intentos previos, escasa o nula red de apoyo y enfermedad psiquiátrica comórbida descompensada.
• Estas recomendaciones son el estándar mínimo de calidad clínica; su omisión constituye una falla de cuidado.`
    },
    {
      id: 'CLIN-T07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.2 Datos clave 1–5',
      pagina: '2',
      contenido: `Dato 1. Más de 720.000 personas mueren por suicidio cada año; tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
Dato 2. Chile 2024: 1.984 suicidios; tasa cercana a 10,5 por 100.000; cuatro de cada cinco hombres; tasas más altas en personas mayores.
Dato 3. 17,4 % de los adultos chilenos ha presentado ideación suicida durante la vida; la depresión es el factor asociado más fuerte.
Dato 4. En pacientes depresivos de atención secundaria, un intento previo multiplica aproximadamente 13 veces la probabilidad de reintento (OR 13,15).
Dato 5. Un episodio depresivo mayor único se asocia a un riesgo casi cuatro veces mayor de intento suicida (OR 3,98).`
    },
    {
      id: 'CLIN-T08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.2 Datos clave 6–10',
      pagina: '2-3',
      contenido: `Dato 6. Solo el 38,5 % de las personas diagnosticadas con trastorno mental en Chile recibe algún tipo de atención en salud mental.
Dato 7. Cerca del 45 % de quienes mueren por suicidio consultaron en atención primaria durante el mes previo.
Dato 8. Riesgo máximo en los tres meses posteriores al alta psiquiátrica: tasa de 1.132 por 100.000 personas-año; asciende a 2.078 si el ingreso fue por ideación o conducta suicida.
Dato 9. El Plan de Seguridad con seguimiento telefónico (SPI+) reduce un 45 % las conductas suicidas a seis meses (OR 0,56) y más que duplica la probabilidad de asistir a tratamiento ambulatorio (OR 2,06).
Dato 10. En personas mayores hospitalizadas en Chile, cerca de una de cada cinco reiteró el intento tras el egreso; los precipitantes más citados fueron conflictos familiares y emociones adversas.`
    },
    {
      id: 'CLIN-T09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.2 Datos clave 11–15',
      pagina: '3',
      contenido: `Dato 11. Guía Clínica AUGE (MINSAL, 2013): evaluar el riesgo suicida en todo paciente con depresión de forma periódica; hospitalizar cuando hay alta letalidad del intento, intentos previos, red de apoyo escasa o nula, o enfermedad psiquiátrica comórbida descompensada.
Dato 12. C-SSRS versión Chile: seis preguntas de ideación y conducta, con puntos de triage: «sí» a ítem 1 o 2 deriva a salud mental; «sí» a ítem 3 y 6 con más de tres meses indica visita domiciliaria lo antes posible; «sí» a ítem 4, 5 y 6 con tres meses o menos indica visita domiciliaria dentro de 24 horas.
Dato 13. En atención primaria chilena, un puntaje de PHQ-9 ≥ 7 maximiza sensibilidad (0,80) y especificidad (0,77) para depresión mayor; el ítem 9 de ideación suicida tiene alta relevancia clínica y no debe eliminarse por razones psicométricas.
Dato 14. El Plan de Seguridad de Stanley y Brown ordena seis pasos: señales de alerta propias, estrategias de afrontamiento sin ayuda, personas y lugares que distraen, personas a quienes pedir ayuda, profesionales y servicios con números anotados, y cómo hacer el entorno más seguro.
Dato 15. El riesgo de suicidio asociado a una depresión no tratada es mayor que el riesgo temporal atribuible al inicio de un antidepresivo; el tratamiento no debe omitirse, pero exige seguimiento estrecho en las semanas posteriores al inicio o al aumento de dosis.`
    },
    {
      id: 'CLIN-T10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.3 Protocolo de lectura del caso clínico — Pasos 1 a 3',
      pagina: '4',
      contenido: `El diagnóstico de riesgo suicida no se improvisa ni se resuelve con una escala aislada. El protocolo de diez pasos es una guía de revisión: cada paso se documenta y cada vacío se convierte en una pregunta.
Paso 1. Delimitar el problema: quién es la persona, qué evento motivó la consulta, en qué contexto y cuál es la demanda explícita.
Paso 2. Reconstruir la trayectoria: número, método, letalidad médica y circunstancias de intentos previos; hospitalizaciones; diagnósticos; tratamientos previos; abandonos y reingresos. Un intento previo «lejano» o «leve» es el predictor individual más fuerte de muerte posterior.
Paso 3. Evaluar la ideación actual con el C-SSRS: seis preguntas graduadas (deseo de estar muerto; pensamientos activos no específicos; ideación activa con método sin plan ni intención; ideación activa con intención sin plan; ideación activa con plan e intención; conducta suicida en últimos tres meses o alguna vez).`
    },
    {
      id: 'CLIN-T11',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.3 Protocolo de lectura del caso clínico — Pasos 4 a 6',
      pagina: '5',
      contenido: `Paso 4. Evaluar la conducta y la preparación: ¿ha juntado medicamentos, obtenido un arma, regalado cosas, escrito notas, ensayado? La preparación observable transforma una ideación en un riesgo inminente.
Paso 5. Identificar factores de riesgo proximales y distales, y factores protectores. Proximales: egreso reciente, duelo agudo, desempleo, acceso a medios, insomnio severo, consumo. Distales: intentos previos, depresión recurrente, antecedentes familiares, trauma. Protectores: red disponible, adherencia, insight, motivo para vivir, ausencia de medios.
Paso 6. Formular el nivel de riesgo: no sale de una suma de factores, sino de una regla explícita que se puede defender: bajo, moderado, alto o crítico.`
    },
    {
      id: 'CLIN-T12',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.3 Protocolo de lectura del caso clínico — Pasos 7 a 10',
      pagina: '5',
      contenido: `Paso 7. Definir la hipótesis diagnóstica: el riesgo suicida no es un diagnóstico en sí mismo; se formula sobre un cuadro clínico (trastorno depresivo mayor recurrente, episodio con síntomas psicóticos, consumo problemático, duelo complicado).
Paso 8. Proponer intervenciones inmediatas: seguridad (retiro o resguardo de medios, compañía), derivación (urgencia, COSAM, hospitalización), Plan de Seguridad escrito, ajuste terapéutico, contacto telefónico estructurado, coordinación con red. La intervención es una secuencia con responsable y plazo.
Paso 9. Identificar la información faltante: informante colateral, revisión del domicilio, registro de licencias, coordinación con el equipo tratante previo. La falta de dato no es un vacío neutro: es un riesgo no estimado.
Paso 10. Documentar y reevaluar: la formulación se escribe en la ficha con nivel, factores, plan y seguimiento; se reevalúa en cada contacto y ante cualquier cambio de contexto, red o tratamiento.`
    },
    {
      id: 'CLIN-T13',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.4 Diccionario operacional — Ideación pasiva y activa no específica',
      pagina: '5',
      contenido: `Ideación pasiva: pensamientos de «preferiría no despertar», «mejor no estar», sin método ni plan. Si aparece: pregunte C-SSRS ítems 1 y 2; no la minimice; explore acceso a medios e intentos previos. En una persona mayor con aislamiento, duelo o dolor crónico, la ideación pasiva es al menos un riesgo moderado-alto.
Ideación activa no específica: pensamientos de suicidarse sin método, plan ni intención (C-SSRS 2). Si aparece: derive a salud mental para evaluación y formulación de riesgo, conforme al protocolo de triage del C-SSRS versión Chile.`
    },
    {
      id: 'CLIN-T14',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.4 Diccionario operacional — Ideación activa con método, intención y plan',
      pagina: '6',
      contenido: `Ideación activa con método: ha pensado en al menos un método, sin plan concreto ni intención de actuar (C-SSRS 3). Si aparece: riesgo moderado-alto; con otros factores (intento previo, aislamiento, acceso a medios), considere visita domiciliaria o hora presencial lo antes posible.
Ideación activa con intención: reconoce cierta intención de actuar, sin plan específico (C-SSRS 4). Si aparece: riesgo alto; evaluación inmediata y visita domiciliaria o hora presencial dentro de 24 horas si hay factores agravantes.
Ideación activa con plan específico e intención: método, lugar, momento y preparación (C-SSRS 5). Si aparece: riesgo crítico; no procede el alta sin observación, retiro de medios y seguimiento estructurado; si hay riesgo severo o extremo, derive al servicio de urgencia más cercano.`
    },
    {
      id: 'CLIN-T15',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.4 Diccionario operacional — Intento, NSSI y acceso a medios',
      pagina: '6',
      contenido: `Intento de suicidio: conducta autolesiva no fatal con intención de morir. Si aparece: documente método, letalidad, circunstancias y seguimiento posterior; un intento previo multiplica aproximadamente trece veces el riesgo de reintento; el paciente debe ser evaluado por especialista e ingresado a tratamiento por depresión en el período entre el intento y la evaluación psiquiátrica.
Autolesión no suicida (NSSI): daño intencional al cuerpo sin intención de morir (cortes superficiales, quemaduras). Si aparece: no es un intento, pero predice intento posterior; explore ideación, plan y acceso a medios; no la interprete como «llamado de atención».
Acceso a medios: disponibilidad de armas, fármacos acumulados, sustancias, cuerdas, lugares de salto. Si aparece: la restricción de medios es la intervención ambiental con mayor evidencia; no confíe en la promesa de no usarlos; coordine retiro o resguardo temporal con un adulto responsable.`
    },
    {
      id: 'CLIN-T16',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.4 Diccionario operacional — Ventana post-alta, letalidad, minimización y psicosis',
      pagina: '6',
      contenido: `Ventana post-alta: período de máximo riesgo tras el egreso hospitalario, especialmente los primeros tres meses. Si aparece: riesgo crítico; contacto estructurado antes de 72 horas, Plan de Seguridad, retiro de medios y reevaluación a las 72 horas, una semana y dos semanas.
Letalidad del método: grado de peligro médico del método utilizado o planificado. Si aparece: alta letalidad, método violento, más de un método simultáneo, seguidilla de intentos o rechazo de ayuda son indicaciones de hospitalización perentoria.
Minimización: el paciente resta importancia al episodio («fue un error», «no era para tanto»). Si aparece: el riesgo real puede estar subestimado; convoque informantes colaterales y revise el domicilio.
Síntomas psicóticos de culpa o ruina: «todo es mi culpa», «perderemos todo». Si aparece: reevalúe el riesgo con especial cautela, porque el juicio sobre la propia situación puede estar distorsionado; estos síntomas se asocian a riesgo crítico.`
    },
    {
      id: 'CLIN-T17',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.5 Interpretación de instrumentos — C-SSRS versión Chile',
      pagina: '7',
      contenido: `La C-SSRS versión Chile pregunta de forma gradual: 1) deseo de estar muerto o no despertar; 2) pensamientos activos no específicos de suicidarse; 3) ideación activa con cualquier método, sin plan ni intención; 4) ideación activa con cierta intención de actuar, sin plan específico; 5) ideación activa con plan específico e intención; 6) conducta suicida en los últimos tres meses o alguna vez en la vida.
Protocolo de respuesta: «sí» a ítem 1 o 2 deriva a atención de salud mental; «sí» a ítem 3 y 6 con más de tres meses indica visita domiciliaria o hora presencial lo antes posible; «sí» a ítem 4, 5 y 6 con tres meses o menos indica visita domiciliaria o hora presencial dentro de 24 horas; si el riesgo es severo o extremo (ideación frecuente, intensa, duradera, con plan definido, síntomas severos, autocontrol deteriorado, desesperanza severa, medio protector ausente o inseguro), derive al servicio de urgencia más cercano.
La C-SSRS no es un diagnóstico: es un ordenador de la entrevista y un disparador de decisiones.`
    },
    {
      id: 'CLIN-T18',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.5 Interpretación de instrumentos — PHQ-9, BHS, SAD PERSONS, AUDIT/DAST y regla transversal',
      pagina: '7',
      contenido: `PHQ-9: en atención primaria chilena, un puntaje de corte de 7 maximiza sensibilidad (0,80) y especificidad (0,77) para depresión mayor; valor predictivo negativo 0,97. El ítem 9 (ideación suicida) tiene alta relevancia clínica y no debe eliminarse por razones psicométricas; un ítem 9 positivo no es un diagnóstico de riesgo: es una señal para preguntar directamente y aplicar el C-SSRS.
Escalas de desesperanza (BHS) y depresión (BDI-II, Ham-D): aportan dimensión y gravedad, pero no reemplazan la entrevista. La desesperanza elevada es un factor de riesgo independiente y un objetivo terapéutico.
SAD PERSONS: escala orientativa, no decisoria; no debe usarse sola para decidir alta, derivación u hospitalización.
Instrumentos de consumo (AUDIT, DAST): el consumo problemático de alcohol y drogas incrementa la vulnerabilidad; su evaluación es parte de la formulación, no un anexo.
Regla transversal: ninguna escala decide por el clínico. La escala ordena la pregunta; la decisión se toma con la entrevista, los informantes, el examen mental y el contexto.`
    },
    {
      id: 'CLIN-T19',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta clínica 1 — Egreso psiquiátrico reciente en ventana crítica',
      pagina: '8-9',
      contenido: `VIN-CLIN-001 (viñeta ficticia). Varón de 34 años, egresado hace 48 horas de hospitalización psiquiátrica breve por intento suicida previo con acceso a medios de alta letalidad; hallado por su hermano. Antecedente de trastorno depresivo mayor recurrente (tres episodios previos), tratamiento irregular con sertralina 100 mg/día y quetiapina 50 mg nocte, adherencia estimada 40 %. Intento previo hace tres años, de menor letalidad. Consumo problemático de alcohol (AUDIT 18). Vive solo, sin red presencial; desempleado seis meses, deuda de arrendamiento, riesgo de desahucio. En urgencia colaborador pero evasivo; minimiza la intencionalidad. Examen mental: ánimo hipotímico, discurso lentificado, ideación suicida pasiva residual («a veces pienso que no valgo la pena»), niega plan activo. C-SSRS tipo 2; PHQ-9 19 (severo), ítem 9 = 2. Derivación a consulta de enlace con primera cita en diez días (gap > 72 h).
Factores protectores: acude derivado por su hermano; reconoce malestar y pide ayuda; el hermano colabora; historial de respuesta parcial a ISRS; acepta derivación; sin acceso actual conocido a medios letales (revisado por el hermano).
Hipótesis: riesgo alto en ventana post-alta por egreso reciente dentro de los tres meses de máximo riesgo, intento previo, depresión recurrente, adherencia irregular, aislamiento y estresores psicosociales agudos. La minimización y el gap > 72 h exigen activación inmediata del Plan de Seguridad y contacto telefónico estructurado.
Resolución modelo: delimitar problema; reconstruir trayectoria; evaluar ideación y conducta; identificar factores de riesgo y protectores; formular nivel alto; hipótesis de riesgo suicida alto en trastorno depresivo mayor recurrente y consumo problemático de alcohol; intervenciones: Plan de Seguridad escrito con el hermano, asegurar retiro de medios, adelantar cita de enlace a menos de 72 h, iniciar seguimiento telefónico estructurado y coordinar con CESFAM; información faltante: capacidad de decisión, revisión farmacológica del domicilio, contacto con red comunitaria y plan de retorno laboral.`
    },
    {
      id: 'CLIN-T20',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta clínica 2 — Adolescente con ideación activa y vínculo escolar',
      pagina: '9-11',
      contenido: `VIN-CLIN-002 (viñeta ficticia). Adolescente mujer de 15 años, segundo medio, vive con madre y abuela materna, padre ausente. Derivada desde liceo tras aislamiento abrupto, descenso del rendimiento y autolesiones no suicidas superficiales en antebrazo izquierdo. Ánimo irritable y disfórico de dos meses, insomnio de conciliación, anhedonia progresiva, pensamientos recurrentes de «no valer la pena». Ciberacoso sostenido en redes sociales durante seis semanas, exclusión del grupo de pares y presión académica autoimpuesta. Niega plan suicida activo actual, pero reconoce ideación recurrente («pienso en desaparecer») y autolesiones no suicidas recurrentes (tres episodios en dos meses). Examen mental: colaboradora pero retraída, vestimenta de manga larga pese al calor, afecto congruente con tristeza y angustia, sin síntomas psicóticos ni consumo. El establecimiento notificó dentro de las primeras 24 horas, pero no se ha formalizado la coordinación clínica con el equipo escolar ni asegurado continuidad.
Factores protectores: vínculo protector con profesora jefe y pertenencia al taller de música escolar; apertura para verbalizar sufrimiento; ausencia de consumo problemático; sin intentos previos conocidos; madre dispuesta a participar; derivación a COSAM activada.
Hipótesis: riesgo moderado-alto en adolescente con sintomatología depresiva, estresor interpersonal agudo (ciberacoso y exclusión escolar) y autolesiones no suicidas recurrentes. La combinación de ideación recurrente, acceso a medios de alta letalidad en el domicilio (medicamentos de la abuela, objetos cortantes) y ausencia de coordinación clínico-escolar formalizada eleva el riesgo. Las NSSI no son un intento, pero predicen intento posterior.
Resolución modelo: delimitar problema; trayectoria; evaluar ideación y conducta (C-SSRS compatible con tipo 2); factores de riesgo y protectores; nivel moderado-alto; hipótesis; intervenciones: formalizar coordinación clínico-escolar en 24 h, retirar o asegurar medicamentos y objetos cortantes, iniciar Plan de Seguridad adaptado con la madre, derivación prioritaria a COSAM y psicoeducación familiar; información faltante: descartar intentos previos no revelados, evaluar riesgo de contagio en pares y precisar plan de contención escolar.`
    },
    {
      id: 'CLIN-T21',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta clínica 3 — Persona mayor en atención primaria con duelo complicado y dolor crónico',
      pagina: '11-12',
      contenido: `VIN-CLIN-003 (viñeta ficticia). Mujer de 68 años, viuda hace 14 meses tras 45 años de matrimonio, vive sola; hija única en otra región con contacto telefónico semanal y visitas trimestrales. Hipertensa controlada, artrosis de rodilla bilateral (dolor crónico 7/10 EVA). Acude a control crónico refiriendo «un cansancio que no se me quita y falta de ganas para levantarme». PHQ-9 16 (moderadamente severa), ítem 9 = 1 («preferiría estar muerta»). Niega plan suicida activo («no haría eso, soy cobarde»), pero reconoce «pensamientos de que no valgo la pena, que soy carga para mi hija». Duelo complicado: llanto diario, evita dormitorio matrimonial, guarda ropa del esposo intacta, no retoma actividades sociales. Insomnio inicial y medio, apetito disminuido (pérdida de 4 kg en 3 meses), lentitud psicomotora. Esposo fallecido por infarto agudo de miocardio súbito en domicilio; ella lo encontró; sin elaboración de duelo («duele demasiado»). Sin antecedentes psiquiátricos, sin consumo, sin intentos previos. Examen mental: ánimo deprimido con labilidad afectiva, discurso hipoacúsico, ideación suicida pasiva tipo 1 (deseo de no despertar), sin plan ni intención, insight preservado. C-SSRS tipo 1; PHQ-9 16, ítem 9 = 1. Derivación a salud mental comunitaria solicitada; lista de espera seis semanas.
Factores protectores: acude regularmente a controles y verbaliza malestar; niega plan activo; sin acceso actual a medios letales; insight preservado; colabora; hija involucrada (controla medicación, contacto semanal, gestiona cita); sin antecedentes psiquiátricos ni intentos previos; adherencia al tratamiento médico crónico.
Hipótesis: riesgo moderado-alto en persona mayor: depresión mayor reactiva a duelo complicado, con ideación pasiva, aislamiento, dolor crónico y gap de tratamiento de seis semanas. El duelo complicado actúa como factor de riesgo independiente que amplifica la vulnerabilidad. La ideación pasiva tipo 1 no debe minimizarse.
Resolución modelo: delimitar; trayectoria; evaluar ideación y conducta; factores; nivel moderado-alto; hipótesis; intervenciones: adelantar cita de salud mental a menos de dos semanas, iniciar Plan de Seguridad con la hija como contacto, revisar acceso a medicación en el domicilio, activar red vecinal o comunitaria y evaluar duelo complicado con instrumento estructurado; información faltante: evaluación cognitiva, riesgo nutricional, revisión farmacológica completa y precisión de la red de apoyo.`
    },
    {
      id: 'CLIN-T22',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta clínica 4 — Hospitalización aguda: ideación activa con plan y síntomas psicóticos',
      pagina: '13-15',
      contenido: `VIN-CLIN-004 (viñeta ficticia). Mujer de 45 años, ingreso voluntario 72 horas previas por ideación suicida activa con plan específico e intención; el esposo encontró una nota despedida en borrador y elementos potencialmente letales en el domicilio. Intento previo hace seis meses con acceso a medios de alta letalidad, que requirió hospitalización en UCI durante 48 horas; alta sin derivación efectiva a centro de salud mental comunitaria. Diagnóstico: trastorno depresivo mayor severo, episodio actual con síntomas psicóticos congruentes (culpa: «todo es mi culpa, arruiné a mi familia»; ruina: «perderemos la casa, mis hijos no tendrán futuro»), en tratamiento con venlafaxina 225 mg/día + quetiapina 200 mg nocte + lorazepam 1 mg/8 h PRN (adherencia 90 %, supervisada por el esposo). Casada 20 años, dos hijos de 16 y 14 años; esposo ingeniero; estabilidad económica aparente, pero deudas de tarjetas, gastos médicos, colegios. Profesora de educación media, con licencia médica de tres meses por burnout docente. Antecedente: madre con depresión severa que falleció por suicidio cuando la paciente tenía 18 años («la encontré yo»); padre con alcoholismo; hermano mayor con TDAH. Motivo de ingreso: escalada de ideación en la última semana («ya no aguanto, el plan está listo»). Examen mental: ánimo deprimido severo con labilidad, lentitud psicomotora marcada, discurso con contenido psicótico de culpa y ruina, ideación suicida activa tipo 5 (plan específico e intención), intención alta («si me dan el alta el viernes lo hago»), insight deteriorado. C-SSRS tipo 5; PHQ-9 25 (severo), ítem 9 = 3. Tratamiento actual: venlafaxina 225 mg + quetiapina 300 mg (aumento) + lorazepam 2 mg/6 h PRN + inicio de litio 600 mg; observación 1:1; Plan de Seguridad escrito con el esposo como contacto; retiro de medios letales del domicilio; derivación prioritaria a centro de salud mental comunitaria a 48 h post-alta.
Factores protectores: ingreso voluntario; acepta hospitalización y observación 1:1; esposo involucrado como cuidador y contacto principal; hijos adolescentes como factor disuasorio verbalizado; tratamiento farmacológico supervisado con adherencia del 90 %; equipo tratante activo; sin consumo actual de alcohol ni sustancias.
Hipótesis: riesgo crítico por ideación activa con plan específico e intención (C-SSRS tipo 5), intención alta verbalizada, intento previo grave reciente, síntomas psicóticos de culpa y ruina, insight deteriorado y antecedente familiar de suicidio materno. La ventana post-alta de tres meses, los síntomas psicóticos persistentes, el trauma familiar no elaborado y el burnout laboral configuran un escenario que exige continuidad intensiva, seguimiento telefónico estructurado y articulación con la red comunitaria antes del alta.
Resolución modelo: delimitar; trayectoria; evaluar ideación y conducta; factores; nivel crítico; hipótesis; intervenciones: mantener observación 1:1, Plan de Seguridad escrito con el esposo, retiro coordinado de medios, seguimiento telefónico estructurado a las 72 h, una y dos semanas, derivación efectiva a centro comunitario a 48 h y evaluación de capacidad de decisión; información faltante: evaluación de riesgo para los hijos, situación laboral real, plan de contactos 24/7 post-alta y evaluación de riesgo de contagio en el entorno escolar.`
    },
    {
      id: 'CLIN-T23',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.1 Qué observar sistemáticamente en la entrevista y el examen mental',
      pagina: '15-16',
      contenido: `El diagnóstico clínico del riesgo suicida no consiste en aplicar un cuestionario aislado, sino en articular la observación directa del examen mental con la reconstrucción biográfica y contextual.
Lenguaje verbal: desesperanza («no veo salida»), carga («soy carga»), despedida («ya arreglé todo»), anhedonia («nada me importa»), culpa o ruina («todo es mi culpa»), pasividad («da lo mismo»).
Conducta observable: llanto, lentitud o agitación psicomotora, evitación del contacto visual, higiene descuidada, entrega de pertenencias, cierre de redes sociales y búsqueda de métodos en línea.
Reconstruir trayectoria clínica y terapéutica: número, método, letalidad médica y circunstancias de intentos previos; hospitalizaciones; diagnósticos; tratamientos previos (fármacos, dosis, duración, adherencia, respuesta) y efectos adversos.
Psicopatología actual: síndrome depresivo, ansiedad o agitación, síntomas psicóticos (culpa, ruina, nihilismo, alucinaciones), impulsividad, disociación y consumo de sustancias.
Factores psicosociales agudos: duelos recientes, rupturas, desempleo, problemas legales o económicos, violencia interpersonal, enfermedades médicas graves, dolor crónico y burnout laboral o académico.
Acceso a medios: armas, fármacos acumulados, sustancias, lugares de salto, cuerdas, conocimiento de métodos y compras recientes.
Planificación: distinguir ideación pasiva de activa, plan (método, lugar, momento, condicionalidad), preparación (ensayos, notas, compra de medios), intención (baja, media, alta) y plazo.
Señales de alerta que activan evaluación formal: verbalización de desesperanza o de ser una carga; ideación de muerte o desaparición; autolesiones no suicidas; entrega de pertenencias o despedidas; aislamiento social abrupto; cambios marcados en rendimiento laboral o académico; consumo creciente de alcohol o sustancias; insomnio severo persistente; agitación o impulsividad; antecedente de intento previo. Ninguna justifica postergar la evaluación. El protocolo MINSAL subraya que preguntar por autolesión y suicidio no induce conductas autolesivas; a menudo reduce la ansiedad asociada y ayuda a que la persona se sienta comprendida.
Preguntas concretas: «¿Ha pensado que sería mejor no estar o no despertar?»; «¿Ha tenido pensamientos de quitarse la vida?»; «¿Ha pensado en algún método?»; «¿Tiene acceso a eso ahora?»; «¿Ha hecho algún intento previo?»; «¿Qué pasó después de ese intento?»; «¿Qué lo ha detenido hasta ahora?»; «¿Quién lo acompañaría si las cosas empeoraran esta noche?»; «¿Estaría dispuesto a firmar un plan de seguridad y a entregar los medios letales que tenga a mano?»; «¿Ha dejado notas, regalado cosas o arreglado asuntos pendientes?».`
    },
    {
      id: 'CLIN-T24',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.2 Información faltante: lista de chequeo mínima',
      pagina: '16-17',
      contenido: `Todo diagnóstico debe cerrar siete áreas de información:
1) Plan y medios: ¿tiene plan concreto? ¿Método, lugar, momento? ¿Acceso real ahora? ¿Ha ensayado? ¿Comprado medios? ¿Nota de despedida?
2) Intentos previos: ¿cuántos? ¿método? ¿letalidad? ¿circunstancias? ¿arrepentimiento posterior? ¿derivación post-intento? ¿adherencia post-alta?
3) Red de apoyo: ¿con quién vive? ¿a quién llama si empeora? ¿familia o amigos conocen la ideación? ¿cuidador principal? ¿red comunitaria?
4) Tratamiento actual: ¿psicofármacos (cuáles, dosis, duración)? ¿psicoterapia (tipo, frecuencia, adherencia)? ¿efectos adversos? ¿respuesta parcial o nula? ¿ajustes recientes?
5) Consumo: alcohol (AUDIT), benzodiacepinas, opioides, cannabis, estimulantes — frecuencia, cantidad, última toma, patrón, abstinencia.
6) Capacidad de decisión: ¿entiende diagnóstico, pronóstico y opciones de tratamiento? ¿puede consentir o rechazar? ¿competencia para alta voluntaria?
7) Voluntad de seguridad: ¿acepta Plan de Seguridad escrito? ¿entrega medios? ¿acude a seguimiento? ¿contacto 24/7 identificado? ¿factor disuasorio (hijos, mascotas, fe, proyectos)?
Regla operativa: si alguna de estas siete áreas no está documentada en la historia clínica, la formulación de riesgo es incompleta y no debe cerrarse el contacto sin una fuente de información que la complete (informante colateral, revisión de receta, contacto telefónico, revisión del domicilio).`
    },
    {
      id: 'CLIN-T25',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.3 Formulación diferencial del riesgo: criterios por nivel',
      pagina: '17-18',
      contenido: `La formulación integra los hallazgos en hipótesis jerarquizadas por nivel de riesgo:
• Ideación pasiva sin plan (pensamientos «mejor no estar», sin método, sin medios, pide ayuda, insight preservado): bajo-moderado; en personas mayores con aislamiento, duelo o dolor crónico, sube a moderado-alto.
• Ideación activa no específica (C-SSRS tipo 2): moderado.
• Ideación activa con método, sin plan ni intención (C-SSRS tipo 3): moderado-alto.
• Ideación activa con intención de actuar, sin plan específico (C-SSRS tipo 4): alto.
• Ideación activa con plan específico e intención (C-SSRS tipo 5): crítico.
• Crisis aguda sobre vulnerabilidad crónica (desencadenante agudo, historia crónica, impulsividad, intento previo): alto-inminente.
• Ventana post-alta psiquiátrica (0–3 meses) con egreso reciente, intento o ideación al ingreso, gap de seguimiento superior a 72 h y estresores psicosociales: crítico.
• Persona mayor post-egreso hospitalaria (mayor de 60 años, hospitalización reciente, intento previo, duelo, aislamiento o dolor, gap ambulatorio): alto.
Reglas «si ocurre X, entonces Y»:
Si hay ideación activa con plan específico e intención (C-SSRS tipo 5) y acceso a medios, entonces el riesgo es crítico y no procede el alta sin observación, retiro de medios y seguimiento estructurado.
Si hay egreso psiquiátrico dentro de los tres meses y gap de seguimiento superior a 72 h, entonces el riesgo es crítico y debe activarse contacto telefónico estructurado antes de ese plazo.
Si hay intento previo, entonces el riesgo de reiteración es sustancialmente mayor y la formulación debe incluir método, letalidad y circunstancias del intento anterior.
Si hay ideación pasiva en una persona mayor con aislamiento, duelo complicado o dolor crónico, entonces no debe minimizarse: el riesgo es al menos moderado-alto y requiere intervención activa sobre el duelo, la red y el dolor.
Si hay autolesiones no suicidas recurrentes, entonces debe explorarse ideación suicida y plan, porque la autolesión predice intento posterior.
Si el paciente minimiza o evade el episodio reciente, entonces el riesgo real puede estar subestimado y deben convocarse informantes colaterales.
Si hay síntomas psicóticos de culpa o ruina, entonces el riesgo debe reevaluarse con especial cautela, porque el juicio sobre la propia situación puede estar distorsionado.
Si la persona verbaliza deseo de morir o «no despertar» en un control de salud, entonces debe iniciarse evaluación formal de riesgo y no limitarse a una respuesta tranquilizadora.`
    },
    {
      id: 'CLIN-T26',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.4 Instrumentos y fuentes de información para la evaluación clínica',
      pagina: '18-19',
      contenido: `• Entrevista clínica estructurada: estándar de referencia; incluye C-SSRS (ideación, intensidad, conducta y letalidad), módulo de suicidio del MINI y módulo de suicidio de la SCID-5-CV.
• C-SSRS versión Chile: distingue cinco tipos de ideación y una pregunta de conducta: 1) deseo de estar muerto; 2) pensamientos activos no específicos; 3) ideación activa con método, sin plan ni intención; 4) ideación activa con intención de actuar, sin plan específico; 5) ideación activa con plan específico e intención; 6) conducta suicida en los últimos tres meses o alguna vez en la vida. No confundir tipo 3 con tipo 5.
• Escalas de cribado: PHQ-9 ítem 9, Beck Scale for Suicide Ideation (BSS), SAD PERSONS (solo orientativo, no decisorio) y C-SSRS Screener. En Chile, la versión de tamizaje de la C-SSRS ha mostrado propiedades psicométricas adecuadas en estudiantes universitarios (Martínez-Nahuel et al., 2026).
• PHQ-9 en atención primaria chilena: corte de 7 maximiza sensibilidad (0,80) y especificidad (0,77) para depresión mayor; el ítem 9 de ideación suicida tiene alta relevancia clínica y no debe eliminarse.
• Evaluación dimensional: Hamilton Depression Scale (Ham-D), Young Mania Rating Scale (YMRS), PANSS para síntomas psicóticos, AUDIT y DAST para consumo, BDI-II y BHS para desesperanza.
• Historia clínica y registros: ingresos previos, urgencias, derivaciones, tratamientos, adherencia (conteo de pastillas, niveles séricos), informes de centros comunitarios y partes judiciales.
• Informantes colaterales: cónyuge o pareja, familiares, cuidadores, equipo tratante previo, servicios sociales, Carabineros; corroboran ideación, plan, medios y adherencia.
• Registros objetivos: recetas, armas, partes policiales, certificados médicos, licencias SUSESO.
• Contexto epidemiológico: tasas locales por edad y sexo, prevalencia de ideación del 17,4 % y brecha de tratamiento del 38,5 %.`
    },
    {
      id: 'CLIN-T27',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.5 Sesgos y errores frecuentes en la lectura clínica',
      pagina: '19',
      contenido: `Quince errores típicos comprometen la formulación de riesgo:
1. Minimizar la ideación «pasiva» sin explorar plan, medios e intentos previos. Ejemplo: persona mayor que dice «preferiría no despertar» y se interpreta como «solo cansancio»; no se pregunta por acceso a medicación ni por deseos de morir más activos.
2. Confiar en «niega plan» sin verificar acceso a medios. Ejemplo: paciente que niega plan, pero tiene en casa fármacos acumulados o un arma; no se revisa el domicilio ni se coordina retiro.
3. Atribuir el riesgo solo al diagnóstico psiquiátrico e ignorar los estresores psicosociales agudos. Ejemplo: se ajusta la dosis del antidepresivo, pero no se aborda el desempleo, la deuda o el aislamiento.
4. Subestimar el riesgo en hombres mayores de 40 o 65 años por menor consulta y mayor letalidad de los métodos.
5. Ignorar un intento previo «leve» o «antiguo». Es el predictor individual más fuerte de reiteración.
6. No diferenciar el deseo de muerte en enfermedad terminal de la ideación suicida depresiva.
7. No preguntar por autolesión no suicida.
8. Depender solo de escalas (PHQ-9, SAD PERSONS) sin entrevista clínica.
9. No documentar la formulación de riesgo (nivel, factores, Plan de Seguridad, seguimiento) en la historia clínica.
10. No activar Plan de Seguridad ni red de apoyo ante riesgo moderado-alto.
11. No evaluar la ventana post-alta (0–3 meses) como factor crítico.
12. No retirar o asegurar medios letales en el domicilio ante riesgo identificado.
13. No derivar a centro comunitario o psiquiatría con prioridad ante riesgo alto o crítico.
14. No involucrar informantes colaterales para corroborar ideación, plan, medios y adherencia cuando el insight está deteriorado o el paciente minimiza.
15. No registrar un Plan de Seguridad escrito, firmado y con contactos 24/7 (línea de crisis, centro comunitario, urgencia, cuidador).`
    },
    {
      id: 'CLIN-T28',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      titulo: '3.1–3.5 Ideación, plan, intento, NSSI y factores de riesgo/protección',
      pagina: '19-20',
      contenido: `3.1 Ideación suicida: pensamientos, ideas o rumiaciones sobre la propia muerte o autolesión letal, desde la forma pasiva («preferiría no despertar») hasta la activa con planificación. La C-SSRS distingue cinco tipos: 1 = deseo de estar muerto; 2 = pensamientos suicidas activos no específicos; 3 = ideación activa con método, sin plan ni intención; 4 = ideación activa con intención de actuar, sin plan específico; 5 = ideación activa con plan específico e intención. Prevalencia de ideación durante la vida en adultos chilenos: 17,4 %.
3.2 Plan suicida: formulación concreta de método, lugar, momento y medios para una autolesión letal. Incluye condicionalidad («si no mejora en X tiempo») y preparación (ensayos, compra de medios, notas). Su presencia con intención configura el nivel de mayor gravedad en la C-SSRS (tipo 5). La restricción de medios es una intervención poblacional con eficacia demostrada.
3.3 Intento de suicidio: conducta autolesiva no fatal con intención de morir, explícita o inferida. Incluye gestos de alta letalidad sin resultado de muerte. Es el predictor individual más fuerte de muerte posterior: un intento previo multiplica aproximadamente trece veces la probabilidad de reintento en pacientes depresivos de atención secundaria (OR 13,15).
3.4 Autolesión no suicida (NSSI): conducta de daño intencional al propio cuerpo sin intención de morir (por ejemplo, cortes superficiales), diferenciada del intento suicida por la intención. No es equivalente de intento, pero predice intento posterior y requiere evaluación específica de ideación, plan y factores de mantenimiento.
3.5 Factores de riesgo y protección clínicos: riesgo: intentos previos (OR 13,15), depresión (ORa ≥ 4,54), episodio depresivo único (OR 3,98), consumo de alcohol, impulsividad, aislamiento, dolor crónico, duelo, desempleo y antecedentes familiares de suicidio. Protección: red de apoyo activo, adherencia al tratamiento, insight y motivación de cambio, responsabilidad familiar (hijos, mascotas), creencias disuasorias, ausencia de acceso a medios letales, contacto con servicios y Plan de Seguridad activo.`
    },
    {
      id: 'CLIN-T29',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      titulo: '3.6–3.10 Formulación de riesgo, Plan de Seguridad, ventana post-alta, reevaluación y brecha de tratamiento',
      pagina: '20-21',
      contenido: `3.6 Formulación de riesgo: juicio clínico integrado, no algorítmico, que clasifica el riesgo en bajo, moderado, alto o crítico y guía decisiones: alta voluntaria o involuntaria, derivación a centro comunitario o urgencia, Plan de Seguridad, seguimiento a 24–72 horas y retiro de medios. La ventana post-alta de 0 a 3 meses es crítica: tasa de 1.132 por 100.000 personas-año a tres meses, y de 2.078 por 100.000 si el ingreso fue por ideación o conducta suicida.
3.7 Plan de Seguridad (Stanley & Brown): documento escrito y consensuado que ordena seis pasos: 1) señales de advertencia personales; 2) estrategias internas de afrontamiento; 3) personas y entornos sociales que sirven para distraerse; 4) personas a las que se puede pedir ayuda durante una crisis; 5) profesionales o servicios de asistencia contactables en crisis, con números anotados; 6) hacer que el entorno sea seguro, eliminando o restringiendo el acceso a los medios letales considerados o utilizados. No es un contrato de no suicidio: esos no funcionan y no tienen respaldo empírico. Se firma con el paciente y, cuando corresponde, con un cuidador. El SPI+ con seguimiento telefónico reduce un 45 % las conductas suicidas a seis meses (OR 0,56) y más que duplica la probabilidad de asistir a tratamiento ambulatorio (OR 2,06).
3.8 Ventana post-alta (0–3 meses): período de máximo riesgo tras el egreso hospitalario psiquiátrico. Tasa de 1.132 por 100.000 personas-año a los tres meses, y de 2.078 por 100.000 si el ingreso fue por ideación o conducta suicida. Requiere seguimiento en menos de 72 horas, Plan de Seguridad, retiro de medios y contacto 24/7.
3.9 Reevaluación continua: el riesgo suicida es dinámico. Requiere reevaluación en cada contacto: cambios en ideación, plan, medios, estresores, adherencia, red de apoyo e insight. No es una categorización estática.
3.10 Brecha de tratamiento: solo el 38,5 % de las personas con diagnóstico de trastorno mental recibe atención en salud mental en Chile. La brecha implica subdiagnóstico, subtratamiento, listas de espera y barreras de acceso, y constituye un factor sistémico de riesgo.`
    },
    {
      id: 'CLIN-T30',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      titulo: '3.11–3.15 Atención primaria, persona mayor, manejo farmacológico, continuidad y postvención',
      pagina: '21-23',
      contenido: `3.11 Contacto con atención primaria: oportunidad. Cerca del 45 % de quienes mueren por suicidio consultaron en atención primaria durante el mes previo. La atención primaria es un punto crítico para la pesquisa, la intervención breve y la derivación. El MINSAL destaca el papel clave del médico de atención primaria en la identificación del riesgo suicida y en la detección y tratamiento de la depresión, así como el rol del equipo psicosocial en monitorear el estado de ánimo y explorar señales de alerta en cada atención.
3.12 Persona mayor post-egreso: en Chile, cerca de una de cada cinco personas mayores hospitalizadas reiteró el intento tras el egreso. Factores asociados: duelo, conflictos familiares, emociones adversas, aislamiento, dolor y polifarmacia. Requiere evaluación geriátrica integral, Plan de Seguridad y seguimiento domiciliario.
3.13 Manejo farmacológico y seguimiento clínico específico: en episodios moderados y graves, el medicamento de primera línea es un ISRS; en adolescentes con depresión moderada y grave, la fluoxetina se inicia en 10 mg diarios y se aumenta gradualmente hasta un máximo de 60 mg según respuesta; los antidepresivos tricíclicos no son de primera línea. El tratamiento farmacológico debe extenderse de 6 a 12 meses después de la remisión completa de síntomas, y toda persona tratada por depresión debe recibir seguimiento por al menos 6 meses desde la remisión total. El riesgo de suicidio después de iniciar un antidepresivo es una preocupación real: algunas personas, especialmente niños y adolescentes, se muestran más inquietas, deprimidas o ansiosas poco después de empezar el tratamiento o tras aumentar la dosis, y la propensión al suicidio puede aumentar si estos síntomas no se detectan y tratan con rapidez. Sin embargo, el riesgo de suicidio derivado de una depresión no tratada es mayor que cualquier riesgo temporal tras iniciar un antidepresivo; por eso el tratamiento no debe omitirse, pero exige seguimiento estrecho en las semanas posteriores al inicio o al aumento de la dosis. En depresiones resistentes o refractarias se debe reevaluar el diagnóstico, sospechar trastorno bipolar, comorbilidad o trastorno de personalidad, y optimizar dosis, cambiar antidepresivo o potenciar con litio, litiorinona o un segundo antidepresivo; en la depresión grave resistente puede utilizarse terapia electroconvulsiva modificada.
3.14 Continuidad de cuidados y seguimiento post-intento: componente central de la Estrategia Nacional 2025–2034: las personas identificadas en riesgo deben recibir atención oportuna, seguimiento constante y apoyo en su recuperación, con articulación entre servicios de salud y apoyos no especializados. La evidencia muestra que el período posterior a un intento o a un alta hospitalaria es el de mayor riesgo, y que ese riesgo es especialmente alto en los primeros meses; la brecha entre la percepción familiar de «ya está mejor» y la vulnerabilidad real es donde ocurren la mayoría de los problemas. El seguimiento debe incluir contacto telefónico estructurado o visitas domiciliarias: si no se logra contacto telefónico, se realiza un segundo intento y, si persiste el fracaso, una visita domiciliaria en un plazo máximo de 24 horas. La línea *4141 está disponible 24/7 y ha generado notificaciones a servicios de salud para continuidad de atención, con coordinación activa con la red de salud mental.
3.15 Postvención: conjunto de acciones y estrategias destinadas a brindar apoyo a personas, familias y comunidades tras una muerte por suicidio, con intervenciones individuales, grupales y comunitarias. Chile cuenta con la Guía «ESTAR» para el acompañamiento de personas, familias y comunidades tras una muerte por suicidio, que entrega herramientas conceptuales y prácticas para una respuesta culturalmente sensible. La postvención no es un gesto de cortesía: es prevención del siguiente suicidio, porque el duelo no atendido y el contagio elevan el riesgo en contactos cercanos.`
    },
    {
      id: 'CLIN-T31',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      titulo: 'Cierre — Articulación diagnóstica con las otras tres áreas',
      pagina: '24-25',
      contenido: `El diagnóstico clínico no es un fin en sí mismo: su utilidad está en activar intervenciones coordinadas en los cuatro ámbitos donde la persona vive, trabaja, estudia y convive. La epidemiología muestra que la depresión es el factor principal de ideación, el intento previo multiplica el riesgo y la ventana post-alta es crítica. La restricción de medios, el Plan de Seguridad con seguimiento y la derivación efectiva solo funcionan si el diagnóstico clínico se traduce en acciones coordinadas.
Frases modelo para integrar con las otras áreas:
1. «El diagnóstico clínico aporta el nivel de riesgo y las medidas inmediatas; el ámbito educacional aporta la detección temprana y el protocolo de derivación en 24 horas.»
2. «El diagnóstico clínico define las restricciones y adaptaciones necesarias; el ámbito laboral aporta la vigilancia de salud y la coordinación de la licencia y el retorno gradual.»
3. «El diagnóstico clínico identifica los contactos de seguridad; el ámbito comunitario aporta los recursos territoriales, los líderes capacitados y el seguimiento de proximidad.»
4. «Ningún nivel de riesgo se cierra en el box: la formulación clínica se vuelve operativa cuando se traduce en un Plan de Seguridad con contactos concretos y en una derivación que efectivamente ocurre.»
Tabla de articulación:
Educacional: punto de contacto estudiante o paciente en tratamiento, riesgo en entorno escolar o universitario, protocolo intersectorial; lo clínico aporta diagnóstico, nivel de riesgo, informe clínico con consentimiento, adaptación de carga académica, coordinación con orientador o equipo psicosocial, derivación post-alta; necesita detección temprana en aula, activación del protocolo en 24 h, formación docente en contención, postvención escolar, espacio seguro.
Laboral: trabajador o paciente con ideación o riesgo detectado en vigilancia de salud, licencia médica, burnout; lo clínico aporta diagnóstico, tratamiento, informe de aptitud con restricciones o adaptaciones, certificado de licencia, coordinación del retorno gradual; necesita detección temprana en vigilancia de salud, adaptaciones del puesto (carga, horarios, tareas), baja y alta coordinadas, prevención psicosocial organizacional.
Comunitaria: paciente de alto riesgo en su territorio, recursos locales (líneas de crisis, grupos de apoyo, CESFAM, programa municipal); lo clínico aporta derivación a recursos comunitarios, psicoeducación familiar, Plan de Seguridad con contactos locales, vigilancia comunitaria de contactos; necesita mapeo de riesgo territorial, organizaciones de base activas, espacios seguros, líderes naturales capacitados, postvención comunitaria, presupuesto municipal.`
    }
  ],

  preguntas: [
    // ===== APARTADO 1 =====
    {
      id: 'CLIN-Q01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '2',
      subtema: 'Dato epidemiológico nacional',
      dificultad: 'media',
      escenario: 'En 2024 Chile registró 1.984 suicidios, con tasa cercana a 10,5 por 100.000 habitantes. Cuatro de cada cinco casos corresponden a hombres y las tasas más altas están en personas mayores.',
      pregunta: '¿Qué dato epidemiológico nacional describe correctamente la situación chilena según el manual?',
      opciones: {
        A: 'La tasa es cercana a diez coma cinco por cien mil habitantes.',
        B: 'La tasa es cercana a veinte coma cinco por cien mil habitantes.',
        C: 'La tasa es cercana a diez coma cinco por mil habitantes totales.',
        D: 'La tasa es cercana a cinco coma diez por cien mil habitantes.'
      },
      correcta: 'A',
      explicacion: 'Pág. 2, Dato 2: en Chile se registraron 1.984 suicidios en 2024, con tasa cercana a 10,5 por 100.000; cuatro de cada cinco corresponden a hombres y las tasas más altas están en personas mayores.'
    },
    {
      id: 'CLIN-Q02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '2',
      subtema: 'Intento previo y riesgo de reintento',
      dificultad: 'alta',
      escenario: 'Un paciente depresivo de atención secundaria tiene un intento suicida previo. El equipo pregunta cuánto aumenta el riesgo de reintento y qué recomienda la Guía AUGE.',
      pregunta: '¿Qué afirmación es correcta según el material clínico?',
      opciones: {
        A: 'El intento previo multiplica tres veces el riesgo de reintento.',
        B: 'El intento previo multiplica trece veces el riesgo de reintento.',
        C: 'El intento previo duplica diez veces el riesgo de reintento.',
        D: 'El intento previo aumenta cinco veces el riesgo de reintento.'
      },
      correcta: 'B',
      explicacion: 'Pág. 2, Dato 4: en pacientes depresivos de atención secundaria, un intento previo multiplica aproximadamente trece veces la probabilidad de reintento (OR 13,15).'
    },
    {
      id: 'CLIN-Q03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '2-3',
      subtema: 'Persona mayor hospitalizada en Chile',
      dificultad: 'media',
      escenario: 'Una persona mayor hospitalizada en Chile egresa tras un intento suicida. El equipo de geriatría pregunta por la probabilidad de reiteración y los precipitantes más citados.',
      pregunta: '¿Qué alternativa describe correctamente el dato nacional y los precipitantes?',
      opciones: {
        A: 'Cerca de una de cada diez reitera; conflictos familiares y emociones adversas.',
        B: 'Cerca de una de cada tres reitera; conflictos familiares y emociones adversas.',
        C: 'Cerca de una de cada cinco reitera; conflictos familiares y emociones adversas.',
        D: 'Cerca de una de cada cinco reitera; problemas económicos y aislamiento social.'
      },
      correcta: 'C',
      explicacion: 'Pág. 2, Dato 10: en personas mayores hospitalizadas en Chile, cerca de una de cada cinco reiteró el intento tras el egreso; los precipitantes más citados fueron conflictos familiares y emociones adversas.'
    },
    {
      id: 'CLIN-Q04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '5',
      subtema: 'Triage C-SSRS ítems 1 y 2',
      dificultad: 'media',
      escenario: 'En un CESFAM se aplica C-SSRS versión Chile. La persona responde afirmativamente al ítem 1 y al ítem 2, sin método, plan ni intención.',
      pregunta: '¿Cuál es la conducta correcta según el triage de la C-SSRS versión Chile?',
      opciones: {
        A: 'Programar visita domiciliaria dentro de veinticuatro horas por ideación activa según protocolo.',
        B: 'Mantener en observación sin derivación porque niega plan e intención actual alguna.',
        C: 'Hospitalizar de inmediato por ideación pasiva evidente en paciente con insomnio persistente.',
        D: 'Derivar a salud mental por respuesta afirmativa a ítems uno o dos.'
      },
      correcta: 'D',
      explicacion: 'Pág. 5 y 7, Dato 12: el triage de la C-SSRS versión Chile indica derivación a salud mental cuando hay respuesta afirmativa a los ítems 1 o 2, con independencia de que no exista plan.'
    },
    {
      id: 'CLIN-Q05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '7',
      subtema: 'Plan de Seguridad de Stanley y Brown',
      dificultad: 'media',
      escenario: 'Un paciente con depresión moderada pregunta por el Plan de Seguridad de Stanley y Brown. El médico debe explicar sus seis pasos y diferenciarlo del contrato de no suicidio.',
      pregunta: '¿Cuál alternativa describe correctamente el Plan de Seguridad?',
      opciones: {
        A: 'Compromiso de no intentar suicidarse, firmado por el paciente, con cláusula de contacto un familiar responsable en crisis.',
        B: 'Señales de alerta, afrontamiento interno, personas que distraen, a quién pedir ayuda, servicios con números y entorno seguro.',
        C: 'Lista de medicamentos prescritos, dosis, horarios y efectos adversos esperados durante las primeras dos semanas de tratamiento ambulatorio.',
        D: 'Consentimiento informado para hospitalización voluntaria, con firma del paciente y de un testigo adulto responsable durante el ingreso.'
      },
      correcta: 'B',
      explicacion: 'Pág. 7, Dato 14 y pág. 21 (3.7): el Plan de Seguridad de Stanley y Brown ordena seis pasos: señales de alerta propias, estrategias de afrontamiento sin ayuda, personas y lugares que distraen, personas a quienes pedir ayuda, profesionales y servicios con números anotados, y cómo hacer el entorno más seguro. No es un contrato de no suicidio.'
    },

    // ===== APARTADO 2 =====
    {
      id: 'CLIN-Q06',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '16-17',
      subtema: 'Regla operativa de información faltante',
      dificultad: 'media',
      escenario: 'El equipo clínico revisa un caso y detecta que no hay información sobre plan, medios, intentos previos, red de apoyo, tratamiento actual, consumo, capacidad de decisión y voluntad de seguridad.',
      pregunta: '¿Qué regla operativa establece el manual cuando falta información crítica?',
      opciones: {
        A: 'Si falta alguna de las siete áreas, la formulación de riesgo es completa.',
        B: 'Si falta alguna de las siete áreas, la formulación de riesgo es opcional.',
        C: 'Si falta alguna de las siete áreas, la formulación de riesgo es incompleta.',
        D: 'Si falta alguna de las siete áreas, la formulación de riesgo es suficiente.'
      },
      correcta: 'C',
      explicacion: 'Pág. 16-17 (2.2): si alguna de estas siete áreas no está documentada en la historia clínica, la formulación de riesgo es incompleta y no debe cerrarse el contacto sin una fuente de información que la complete.'
    },
    {
      id: 'CLIN-Q07',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '19',
      subtema: 'Alcance no decisorio de SAD PERSONS',
      dificultad: 'media',
      escenario: 'Un residente aplica SAD PERSONS a una paciente que vive sola, con insomnio severo e ideación pasiva, y obtiene un puntaje bajo. Propone alta inmediata.',
      pregunta: '¿Cuál es la conducta correcta según el manual?',
      opciones: {
        A: 'Aceptar puntaje bajo como criterio suficiente y otorgar alta inmediata.',
        B: 'Repetir SAD PERSONS a las veinticuatro horas para confirmar riesgo.',
        C: 'Descartar riesgo porque la escala no detectó factores graves actuales.',
        D: 'Usar SAD PERSONS solo como orientación y completar entrevista clínica.'
      },
      correcta: 'D',
      explicacion: 'Pág. 19 (2.5, error 8) y pág. 7: SAD PERSONS es una escala orientativa y no decisoria; no debe usarse sola para decidir alta, derivación u hospitalización. El estándar exige entrevista, C-SSRS, evaluación de red e informante colateral cuando corresponde.'
    },
    {
      id: 'CLIN-Q08',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '17-18',
      subtema: 'Ideación pasiva en persona mayor',
      dificultad: 'alta',
      escenario: 'Una mujer de 68 años con duelo complicado a 14 meses presenta ideación pasiva tipo 1, sin plan ni intención. Vive sola y tiene dolor crónico.',
      pregunta: '¿Cómo debe formularse el riesgo según el manual?',
      opciones: {
        A: 'Riesgo bajo; la ideación pasiva en persona mayor no se minimiza.',
        B: 'Riesgo moderado-alto; la ideación pasiva en persona mayor no se minimiza.',
        C: 'Riesgo crítico; la ideación pasiva en persona mayor no se minimiza.',
        D: 'Riesgo moderado-alto; la ideación pasiva en persona mayor se minimiza.'
      },
      correcta: 'B',
      explicacion: 'Pág. 17-18 (2.3): si hay ideación pasiva en una persona mayor con aislamiento, duelo complicado o dolor crónico, entonces no debe minimizarse: el riesgo es al menos moderado-alto y requiere intervención activa sobre el duelo, la red y el dolor.'
    },
    {
      id: 'CLIN-Q09',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '19',
      subtema: 'Error por no convocar informante colateral',
      dificultad: 'media',
      escenario: 'Un paciente minimiza el episodio reciente y evita hablar del intento. El médico considera que el relato tranquilizador permite alta.',
      pregunta: '¿Qué error de lectura clínica describe el manual en este caso?',
      opciones: {
        A: 'Convocar al informante colateral y revisar el domicilio antes del alta.',
        B: 'Aplicar únicamente C-SSRS y otorgar alta si el resultado es negativo.',
        C: 'No convocar informante colateral ni revisar el domicilio antes del alta.',
        D: 'Citar a control en dos semanas sin entrevistar a la pareja.'
      },
      correcta: 'C',
      explicacion: 'Pág. 19 (2.5, error 14): no involucrar informantes colaterales para corroborar ideación, plan, medios y adherencia cuando el insight está deteriorado o el paciente minimiza. También 2.1: cuando el paciente minimiza, el riesgo real puede estar subestimado y deben convocarse informantes colaterales y revisarse el domicilio.'
    },
    {
      id: 'CLIN-Q10',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '17-18',
      subtema: 'Regla C-SSRS tipo 5 con acceso a medios',
      dificultad: 'alta',
      escenario: 'En un caso de ideación activa con plan específico e intención (C-SSRS tipo 5) y acceso a medios, el equipo debate si puede dar alta con seguimiento ambulatorio.',
      pregunta: '¿Qué regla del manual aplica a este caso?',
      opciones: {
        A: 'Si hay tipo cinco y acceso a medios, el riesgo es moderado y procede la alta.',
        B: 'Si hay tipo cinco y acceso a medios, el riesgo es bajo y procede la alta.',
        C: 'Si hay tipo cinco y acceso a medios, el riesgo es alto y procede la alta.',
        D: 'Si hay tipo cinco y acceso a medios, el riesgo es crítico y no procede alta.'
      },
      correcta: 'D',
      explicacion: 'Pág. 17-18 (2.3): si hay ideación activa con plan específico e intención (C-SSRS tipo 5) y acceso a medios, entonces el riesgo es crítico y no procede el alta sin observación, retiro de medios y seguimiento estructurado.'
    },

    // ===== APARTADO 3 =====
    {
      id: 'CLIN-Q11',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      pagina: '20-21',
      subtema: 'Primera línea y mantención farmacológica',
      dificultad: 'media',
      escenario: 'Un paciente con depresión moderada inicia tratamiento con ISRS. Pregunta por qué no se le indica un tricíclico y cuánto debe mantener el fármaco tras la remisión.',
      pregunta: '¿Qué alternativa es correcta según la Guía Clínica AUGE?',
      opciones: {
        A: 'Tricíclico primera línea; mantener de seis a doce meses tras remisión completa.',
        B: 'ISRS primera línea; mantener de tres a seis meses tras remisión completa.',
        C: 'ISRS primera línea; mantener de seis a doce meses tras remisión completa.',
        D: 'ISRS primera línea; mantener de doce a dieciocho meses tras remisión completa.'
      },
      correcta: 'C',
      explicacion: 'Pág. 20-21 (3.13): en episodios moderados y graves, el medicamento de primera línea es un ISRS; los tricíclicos no son de primera línea. El tratamiento farmacológico debe extenderse de 6 a 12 meses después de la remisión completa de síntomas, y toda persona tratada por depresión debe recibir seguimiento por al menos 6 meses desde la remisión total.'
    },
    {
      id: 'CLIN-Q12',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      pagina: '20-21',
      subtema: 'Fluoxetina en adolescentes',
      dificultad: 'alta',
      escenario: 'Una adolescente de 16 años con depresión moderada y autolesiones no suicidas recurrentes inicia fluoxetina. La madre pregunta dosis inicial, máximo y seguimiento.',
      pregunta: '¿Qué alternativa describe correctamente la indicación en adolescentes según el manual?',
      opciones: {
        A: 'Iniciar veinte miligramos diarios y aumentar gradualmente hasta ochenta miligramos.',
        B: 'Iniciar diez miligramos diarios y aumentar gradualmente hasta sesenta miligramos.',
        C: 'Iniciar cinco miligramos diarios y aumentar gradualmente hasta treinta miligramos.',
        D: 'Iniciar quince miligramos diarios y aumentar gradualmente hasta cuarenta miligramos.'
      },
      correcta: 'B',
      explicacion: 'Pág. 20-21 (3.13): en adolescentes con depresión moderada y grave, la fluoxetina se inicia en 10 mg diarios y se aumenta gradualmente hasta un máximo de 60 mg según respuesta.'
    },
    {
      id: 'CLIN-Q13',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      pagina: '21-22',
      subtema: 'Activación inicial y seguimiento estrecho',
      dificultad: 'alta',
      escenario: 'Un hombre de 22 años inicia sertralina 50 mg por depresión mayor con ideación pasiva. A los cinco días refiere más ansiedad y pensamientos de muerte. La madre exige suspender.',
      pregunta: '¿Cuál es la conducta correcta según el manual?',
      opciones: {
        A: 'Suspender el antidepresivo de inmediato y derivar a urgencia por activación inicial.',
        B: 'Cambiar a un tricíclico porque la activación inicial sugiere falla del ISRS.',
        C: 'Añadir benzodiacepina en dosis alta y suspender el antidepresivo hasta calmar inquietud.',
        D: 'Mantener o ajustar antidepresivo con seguimiento estrecho; depresión no tratada mata más.'
      },
      correcta: 'D',
      explicacion: 'Pág. 21-22 (3.13): el riesgo de suicidio asociado a una depresión no tratada es mayor que el riesgo temporal atribuible al inicio de un antidepresivo. El tratamiento no debe omitirse, pero exige seguimiento estrecho en las semanas posteriores al inicio o al aumento de dosis.'
    },
    {
      id: 'CLIN-Q14',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      pagina: '21',
      subtema: 'Contrato de no suicidio vs Plan de Seguridad',
      dificultad: 'media',
      escenario: 'Una paciente con ideación suicida activa tipo 4 y desesperanza intensa. El residente propone firmar un contrato de no suicidio como condición para el alta.',
      pregunta: '¿Qué alternativa es correcta según el manual?',
      opciones: {
        A: 'Aceptar contrato de no suicidio porque la firma compromete al paciente y reduce riesgo.',
        B: 'Sustituir contrato por promesa verbal y citar en un mes sin Plan de Seguridad.',
        C: 'Rechazar contrato de no suicidio y usar Plan de Seguridad de Stanley y Brown.',
        D: 'Aceptar contrato de no suicidio y complementarlo con llamada telefónica informal a dos meses.'
      },
      correcta: 'C',
      explicacion: 'Pág. 21 (3.7) y pág. 7, Dato 14: el Plan de Seguridad de Stanley y Brown ordena seis pasos y no es un contrato de no suicidio. Los contratos de no suicidio no funcionan y no tienen respaldo empírico; corresponde rechazarlos y usar el Plan de Seguridad escrito.'
    },
    {
      id: 'CLIN-Q15',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico del diagnóstico clínico',
      pagina: '18',
      subtema: 'Psicosis de culpa y ruina con ideación tipo 4',
      dificultad: 'alta',
      escenario: 'Una mujer de 45 años con depresión mayor severa presenta síntomas psicóticos de culpa y ruina, C-SSRS tipo 4 sin plan específico. El residente propone mantener tratamiento ambulatorio.',
      pregunta: '¿Qué conducta corresponde según el manual?',
      opciones: {
        A: 'Mantener tratamiento ambulatorio porque no hay plan específico ni intención clara alguna.',
        B: 'Reevaluar riesgo con especial cautela y considerar hospitalización por psicosis de culpa.',
        C: 'Aumentar antidepresivo y citar en dos semanas porque psicosis no modifica riesgo.',
        D: 'Derivar a urgencia porque todo síntoma psicótico de culpa implica riesgo inminente.'
      },
      correcta: 'B',
      explicacion: 'Pág. 18 (2.3): si hay síntomas psicóticos de culpa o ruina, entonces el riesgo debe reevaluarse con especial cautela, porque el juicio sobre la propia situación puede estar distorsionado; estos síntomas se asocian a riesgo crítico y justifican considerar hospitalización.'
    }
  ],

  verificacion: [
    { pagina: '1', tarjetas: ['CLIN-T01'] },
    { pagina: '2', tarjetas: ['CLIN-T02', 'CLIN-T03', 'CLIN-T04', 'CLIN-T05', 'CLIN-T07', 'CLIN-T08'] },
    { pagina: '3', tarjetas: ['CLIN-T05', 'CLIN-T06', 'CLIN-T08', 'CLIN-T09'] },
    { pagina: '4', tarjetas: ['CLIN-T10'] },
    { pagina: '5', tarjetas: ['CLIN-T11', 'CLIN-T12', 'CLIN-T13'] },
    { pagina: '6', tarjetas: ['CLIN-T14', 'CLIN-T15', 'CLIN-T16'] },
    { pagina: '7', tarjetas: ['CLIN-T17', 'CLIN-T18'] },
    { pagina: '8-9', tarjetas: ['CLIN-T19'] },
    { pagina: '9-11', tarjetas: ['CLIN-T20'] },
    { pagina: '11-12', tarjetas: ['CLIN-T21'] },
    { pagina: '13-15', tarjetas: ['CLIN-T22'] },
    { pagina: '15-16', tarjetas: ['CLIN-T23'] },
    { pagina: '16-17', tarjetas: ['CLIN-T24'] },
    { pagina: '17-18', tarjetas: ['CLIN-T25'] },
    { pagina: '18-19', tarjetas: ['CLIN-T26'] },
    { pagina: '19', tarjetas: ['CLIN-T27', 'CLIN-T28'] },
    { pagina: '20-21', tarjetas: ['CLIN-T29', 'CLIN-T30'] },
    { pagina: '21-23', tarjetas: ['CLIN-T30'] },
    { pagina: '24-25', tarjetas: ['CLIN-T31'] }
  ]
};