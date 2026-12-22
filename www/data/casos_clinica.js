export const casosClinica = [
  {
    id: "CLIN-01",
    area: "clinica",
    subtema: "Triage C-SSRS: ítems 1 y 2",
    dificultad: "media",
    caso: "Mujer de 42 años consulta en CESFAM por insomnio y desánimo de tres meses. Al aplicar C-SSRS responde afirmativamente al ítem 1 (deseo de estar muerta) y al ítem 2 (pensamientos activos no específicos). Niega método, plan o intención, y refiere que nunca ha intentado quitarse la vida. PHQ-9 de 14, ítem 9 en 1. El médico general debe decidir la conducta inmediata.",
    opciones: [
      "Derivar a atención de salud mental conforme al triage Chile por respuesta afirmativa a ítems 1 o 2.",
      "Programar visita domiciliaria dentro de 24 horas por ideación activa con intención y factores agravantes según protocolo clínico.",
      "Indicar hospitalización inmediata por ideación pasiva evidente en paciente con insomnio y desánimo persistente de tres meses.",
      "Mantener en observación sin derivación porque niega plan e intención y nunca ha realizado intento suicida previo alguno."
    ],
    correcta: 0,
    explicacion: "El triage de la C-SSRS versión Chile indica derivación a salud mental cuando hay respuesta afirmativa a los ítems 1 o 2, con independencia de que no exista plan. Programar visita en 24 horas corresponde a ítems 4, 5 y 6 recientes; hospitalizar u observar sin derivar subestima la ideación pasiva."
  },
  {
    id: "CLIN-02",
    area: "clinica",
    subtema: "Triage C-SSRS: ítem 3 con ítem 6 antiguo",
    dificultad: "alta",
    caso: "Hombre de 38 años con antecedente de intento suicida hace cinco meses consulta por desesperanza. C-SSRS: ítem 3 positivo (ideación activa con método, sin plan ni intención) e ítem 6 positivo por conducta suicida ocurrida hace más de tres meses. Niega intención actual y no tiene plan específico. El equipo de salud mental debe definir el plazo de contacto inmediato.",
    opciones: [
      "Derivar a salud mental sin urgencia porque la ideación es pasiva y no existe intención actual declarada alguna.",
      "Hospitalizar de inmediato por ideación activa con método aunque no haya plan ni intención actualmente declarados en el relato.",
      "Programar visita domiciliaria o hora presencial lo antes posible por ítem 3 positivo e ítem 6 antiguo según triage.",
      "Activar visita domiciliaria dentro de 24 horas por ítem 3 positivo e ítem 6 con más de tres meses."
    ],
    correcta: 2,
    explicacion: "El triage Chile establece que sí a ítem 3 y 6 con más de tres meses indica visita domiciliaria o hora presencial lo antes posible, no dentro de 24 horas. La visita en 24 horas se reserva para ítems 4, 5 y 6 con tres meses o menos. Derivar sin urgencia u hospitalizar de inmediato desconoce el nivel intermedio."
  },
  {
    id: "CLIN-03",
    area: "clinica",
    subtema: "Triage C-SSRS: ítems 4, 5 y 6 recientes",
    dificultad: "alta",
    caso: "Adolescente de 16 años es evaluada en urgencia por ideación suicida. C-SSRS: ítem 4 positivo (ideación activa con cierta intención de actuar, sin plan específico) e ítem 6 positivo por intento abortado hace dos semanas. No hay plan concreto ni método definido. La madre refiere mayor irritabilidad y aislamiento. El equipo de turno debe decidir el plazo y tipo de contacto clínico.",
    opciones: [
      "Derivar a salud mental ambulatoria en el plazo habitual porque no hay plan específico ni método concreto definido.",
      "Programar visita domiciliaria o hora presencial dentro de 24 horas por ítems 4 y 6 recientes según triage Chile.",
      "Programar contacto lo antes posible por ítem 4 positivo sin considerar el intento abortado de hace dos semanas.",
      "Hospitalizar de inmediato en unidad de agudos por ideación activa con intención y conducta suicida reciente abortada."
    ],
    correcta: 1,
    explicacion: "El triage Chile indica visita domiciliaria o hora presencial dentro de 24 horas cuando hay sí a ítems 4, 5 y 6 con tres meses o menos. El intento abortado de dos semanas activa el ítem 6 reciente. Programar lo antes posible corresponde a ítem 3 con ítem 6 antiguo; derivar al plazo habitual u hospitalizar desconoce el nivel alto."
  },
  {
    id: "CLIN-04",
    area: "clinica",
    subtema: "PHQ-9: punto de corte en APS",
    dificultad: "media",
    caso: "Mujer de 50 años consulta en CESFAM por tristeza y cansancio de dos meses. Se aplica PHQ-9 y obtiene 9 puntos; el ítem 9 marca 0. La médica general duda si el puntaje es suficiente para iniciar tratamiento por depresión mayor o si debe repetir el tamizaje en otro control. No hay riesgo suicida aparente ni intentos previos documentados en su historia.",
    opciones: [
      "Repetir el PHQ-9 en tres meses porque el puntaje obtenido no alcanza el corte diagnóstico validado para depresión.",
      "Solicitar BHS y BDI-II antes de decidir tratamiento porque el PHQ-9 no evalúa depresión mayor de forma válida.",
      "Iniciar tratamiento solo si el ítem 9 es positivo, ya que el resto del puntaje no tiene valor clínico.",
      "Iniciar evaluación y tratamiento por depresión mayor con PHQ-9 de 9, pues el corte 7 maximiza sensibilidad y especificidad en APS."
    ],
    correcta: 3,
    explicacion: "En atención primaria chilena el puntaje de corte 7 del PHQ-9 maximiza sensibilidad (0,80) y especificidad (0,77), con valor predictivo negativo de 0,97. Un puntaje de 9 supera el corte y respalda iniciar evaluación y tratamiento. Esperar tres meses, exigir ítem 9 positivo o pedir BHS antes de decidir posterga un tratamiento indicado."
  },
  {
    id: "CLIN-05",
    area: "clinica",
    subtema: "PHQ-9 ítem 9 positivo: paso siguiente",
    dificultad: "media",
    caso: "Hombre de 29 años acude a control en CESFAM. PHQ-9 total de 12 y ítem 9 en 2 (pensamientos de que estaría mejor muerto varios días). No refiere intentos previos ni uso de sustancias. La enfermera que aplicó el instrumento debe decidir el siguiente paso de la evaluación clínica sin cerrar el contacto con una respuesta tranquilizadora y sin minimizar el hallazgo.",
    opciones: [
      "Preguntar directamente por ideación suicida y aplicar C-SSRS para precisar tipo, plan, intención y conducta previa reciente.",
      "Reevaluar el PHQ-9 en dos semanas y derivar a salud mental solo si el ítem 9 persiste positivo.",
      "Tranquilizar al paciente explicando que el ítem 9 no implica riesgo y continuar control habitual sin más preguntas.",
      "Derivar de inmediato a urgencia por ideación activa con plan, sin necesidad de aplicar C-SSRS ni explorar método."
    ],
    correcta: 0,
    explicacion: "Un ítem 9 positivo del PHQ-9 no es diagnóstico de riesgo: es una señal para preguntar directamente y aplicar la C-SSRS. Solo la entrevista precisa tipo de ideación, plan, intención, acceso a medios y conducta previa. Reevaluar en dos semanas, tranquilizar o derivar sin evaluación incumple el estándar de pesquisa."
  },
  {
    id: "CLIN-06",
    area: "clinica",
    subtema: "SAD PERSONS: alcance no decisorio",
    dificultad: "media",
    caso: "Mujer de 55 años con ideación pasiva y antecedente de un intento hace años es evaluada en urgencia. El residente aplica SAD PERSONS y obtiene puntaje bajo; propone alta inmediata sin entrevista adicional ni contacto con informante. La paciente vive sola y presenta insomnio severo de tres semanas. El equipo debe definir si la escala basta para decidir el alta clínicamente.",
    opciones: [
      "Aceptar el puntaje bajo de SAD PERSONS como criterio suficiente de bajo riesgo y otorgar alta inmediata sin más.",
      "Aplicar únicamente SAD PERSONS y repetirla a las 24 horas para confirmar el bajo riesgo antes del alta.",
      "Usar SAD PERSONS solo como orientación y completar entrevista, C-SSRS, red de apoyo e informante colateral si corresponde.",
      "Descartar riesgo suicida porque la paciente no verbaliza plan activo y la escala no detectó factores graves actuales."
    ],
    correcta: 2,
    explicacion: "SAD PERSONS es una escala orientativa y no decisoria: no debe usarse sola para decidir alta, derivación u hospitalización. El estándar exige entrevista, C-SSRS, evaluación de red e informante colateral cuando la paciente vive sola y tiene insomnio severo. Aceptar el puntaje bajo o repetir la escala sin entrevista subestima el riesgo."
  },
  {
    id: "CLIN-07",
    area: "clinica",
    subtema: "BHS: desesperanza como factor independiente",
    dificultad: "media",
    caso: "Hombre de 47 años en tratamiento por depresión presenta desesperanza marcada, fatigabilidad y aislamiento. BHS de 14 puntos; PHQ-9 de 18; ítem 9 en 1. No hay plan suicida actual ni intento previo. El residente propone aumentar antidepresivo y reevaluar en un mes, sin explorar ideación ni factores protectores. La supervisora debe corregir la conducta clínica y documentar el plan.",
    opciones: [
      "Mantener el plan propuesto porque la BHS no es un instrumento de riesgo suicida y no requiere acción adicional.",
      "Explorar ideación con C-SSRS, evaluar factores protectores y ajustar la frecuencia de seguimiento según el nivel de desesperanza elevada.",
      "Derivar a urgencia porque la desesperanza elevada equivale siempre a ideación suicida activa con plan específico definido y método.",
      "Suspender el antidepresivo por desesperanza elevada y citar en un mes para reevaluar la evolución clínica del paciente."
    ],
    correcta: 1,
    explicacion: "La desesperanza elevada en la BHS es factor de riesgo independiente y objetivo terapéutico, pero no equivale a ideación activa. Corresponde explorar ideación con C-SSRS, evaluar factores protectores y ajustar seguimiento. Mantener el plan sin explorar, derivar por equivalencia automática o suspender el antidepresivo son errores que subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-08",
    area: "clinica",
    subtema: "AUDIT/DAST: consumo en la formulación",
    dificultad: "media",
    caso: "Mujer de 33 años consulta por ánimo deprimido y episodios de angustia. Reconoce consumo de alcohol de fin de semana con embriaguez ocasional. AUDIT de 17 y DAST de 4. PHQ-9 de 15, ítem 9 en 1; C-SSRS tipo 1. No hay intento previo. El médico debe integrar el consumo en la formulación de riesgo antes de definir el plan.",
    opciones: [
      "Diferir la evaluación de consumo porque el AUDIT no se relaciona con riesgo suicida y el plan se define solo con C-SSRS.",
      "Indicar solo tratamiento para consumo y reevaluar riesgo suicida cuando el AUDIT baje a rango de bajo riesgo.",
      "Mantener el plan sin cambios porque el consumo es de fin de semana y no constituye factor de riesgo relevante.",
      "Integrar el consumo problemático en la formulación de riesgo y coordinar tratamiento del consumo junto al seguimiento suicida."
    ],
    correcta: 3,
    explicacion: "El consumo problemático de alcohol y drogas incrementa la vulnerabilidad suicida: entre personas con dependencia el riesgo alcanza 32,1% frente a 19,2% sin dependencia. AUDIT y DAST son parte de la formulación, no anexo. Diferir la evaluación, tratar solo el consumo o mantener el plan sin integrarlo omite un factor de riesgo modificable."
  },
  {
    id: "CLIN-09",
    area: "clinica",
    subtema: "C-SSRS tipo 2: ideación activa no específica",
    dificultad: "media",
    caso: "Hombre de 62 años viudo reciente consulta por llanto y desgano. C-SSRS: ítem 2 positivo (pensamientos activos no específicos de quitarse la vida), sin método, plan ni intención; ítem 6 negativo. PHQ-9 de 17, ítem 9 en 1. Vive con su hija, quien refiere que lo ha visto más callado. El médico debe definir la conducta según el triage Chile.",
    opciones: [
      "Derivar a atención de salud mental conforme al triage Chile por respuesta afirmativa al ítem 2 de la C-SSRS.",
      "Programar visita domiciliaria dentro de 24 horas por ideación activa con método según el protocolo clínico nacional vigente.",
      "Programar contacto lo antes posible por ideación activa no específica y antecedente de viudez reciente en el domicilio.",
      "Mantener en control ambulatorio habitual porque no hay plan ni intención y el ítem 6 es negativo actualmente."
    ],
    correcta: 0,
    explicacion: "El triage Chile indica derivación a salud mental cuando hay sí a ítem 1 o 2. El ítem 2 positivo corresponde a ideación activa no específica y exige evaluación por salud mental. La visita en 24 horas se reserva para ítems 4, 5 y 6 recientes; mantener control habitual o programar contacto lo antes posible desconoce el nivel de triage."
  },
  {
    id: "CLIN-10",
    area: "clinica",
    subtema: "C-SSRS tipo 3 vs tipo 5",
    dificultad: "alta",
    caso: "Mujer de 41 años refiere haber pensado en ahorcarse, pero niega plan concreto, lugar, momento e intención de actuar. C-SSRS: ítem 3 positivo, ítem 4 y 5 negativos, ítem 6 negativo. Sin intentos previos. El médico debe distinguir el tipo de ideación para fijar el nivel de riesgo y el plazo de contacto clínico correspondiente según la C-SSRS versión Chile.",
    opciones: [
      "Clasificar como ideación activa con plan específico e intención, y derivar de inmediato a urgencia hospitalaria por riesgo crítico.",
      "Clasificar como ideación pasiva y mantener en control ambulatorio porque no hay plan ni intención de actuar actual.",
      "Clasificar como ideación activa con método sin plan ni intención (tipo 3) y programar contacto lo antes posible.",
      "Clasificar como ideación activa con intención sin plan específico (tipo 4) y programar visita domiciliaria en 24 horas."
    ],
    correcta: 2,
    explicacion: "El ítem 3 positivo con ítems 4 y 5 negativos configura ideación activa con método sin plan ni intención (tipo 3), que según el triage Chile indica visita domiciliaria o hora presencial lo antes posible. Confundirlo con tipo 4 o 5 eleva innecesariamente el riesgo; clasificarlo como pasivo lo subestima."
  },
  {
    id: "CLIN-11",
    area: "clinica",
    subtema: "Ventana post-alta: tasas 1.132 vs 2.078",
    dificultad: "alta",
    caso: "Hombre de 36 años egresa de hospitalización psiquiátrica tras un episodio depresivo con ideación suicida. Su ingreso fue por ideación y no por intento. El equipo tratante discute el riesgo de suicidio en los tres meses posteriores al alta y la necesidad de seguimiento estructurado. La supervisora debe precisar la tasa de riesgo aplicable a este egreso según la evidencia nacional.",
    opciones: [
      "Tasa de 1.132 por 100.000 personas-año, igual para todo egreso psiquiátrico sin distinción del motivo de ingreso clínico.",
      "Tasa de 2.078 por 100.000 personas-año, porque el ingreso fue por ideación o conducta suicida según la evidencia.",
      "Tasa de 1.132 por 100.000 personas-año, porque no hubo intento previo y el ingreso fue solo por ideación.",
      "Tasa de 2.078 por 100.000 personas-año, porque todo egreso psiquiátrico tiene el mismo riesgo independiente del motivo de ingreso."
    ],
    correcta: 1,
    explicacion: "La tasa de suicidio en los tres meses posteriores al alta es 1.132 por 100.000 personas-año, y asciende a 2.078 si el ingreso fue por ideación o conducta suicida. El caso corresponde al segundo escenario. Aplicar la tasa general sin distinguir el motivo, o atribuir el mismo riesgo a todo egreso, subestima la ventana crítica."
  },
  {
    id: "CLIN-12",
    area: "clinica",
    subtema: "Gap de seguimiento mayor a 72 horas",
    dificultad: "alta",
    caso: "Mujer de 28 años egresa de hospitalización por intento suicida. La derivación a consulta de enlace quedó agendada para diez días después del alta. Vive con su madre, quien retiró los fármacos del domicilio. La paciente asiste a control y refiere ánimo deprimido leve, sin ideación actual. La supervisora debe evaluar la brecha de seguimiento y decidir si debe adelantarse el contacto.",
    opciones: [
      "Mantener la cita a diez días porque la paciente no presenta ideación actual y los fármacos fueron retirados.",
      "Citar a la paciente en un mes porque el riesgo disminuye una vez retirados los medios del domicilio.",
      "Derivar a urgencia de inmediato porque el gap de seguimiento ya configura riesgo crítico con ideación actual activa sostenida.",
      "Adelantar el contacto a menos de 72 horas porque el gap supera la ventana crítica de seguimiento post-alta."
    ],
    correcta: 3,
    explicacion: "La ventana post-alta de tres meses es crítica y el seguimiento debe ocurrir en menos de 72 horas. Un gap de diez días supera ese plazo y exige adelantar el contacto. Mantener la cita, citar en un mes o derivar a urgencia sin ideación activa no corresponden al nivel de riesgo del caso."
  },
  {
    id: "CLIN-13",
    area: "clinica",
    subtema: "Plan de Seguridad: seis pasos",
    dificultad: "media",
    caso: "Hombre de 44 años con ideación suicida pasiva y depresión moderada recibe alta de urgencia. La psiquiatra indica Plan de Seguridad de Stanley y Brown. El paciente pregunta qué debe incluir el documento escrito y consensuado antes de retirarse. La psiquiatra debe explicar los seis pasos del plan y su diferencia con un contrato de no suicidio firmado por ambos.",
    opciones: [
      "Señales de alerta, afrontamiento interno, personas que distraen, a quién pedir ayuda, servicios con números y entorno seguro.",
      "Compromiso de no intentar suicidarse, firmado por el paciente, con cláusula de contacto a familiares en caso de crisis.",
      "Lista de medicamentos prescritos, dosis, horarios y efectos adversos esperados durante las primeras dos semanas de tratamiento ambulatorio.",
      "Consentimiento informado para hospitalización voluntaria, con firma del paciente y de un testigo adulto responsable."
    ],
    correcta: 0,
    explicacion: "El Plan de Seguridad de Stanley y Brown ordena seis pasos: señales de alerta propias, estrategias de afrontamiento sin ayuda, personas y lugares que distraen, personas a quienes pedir ayuda, profesionales y servicios con números anotados, y cómo hacer el entorno más seguro. No es un contrato de no suicidio, que carece de respaldo empírico."
  },
  {
    id: "CLIN-14",
    area: "clinica",
    subtema: "SPI+: reducción del 45% a seis meses",
    dificultad: "alta",
    caso: "Un CESFAM implementa seguimiento telefónico estructurado tras alta por ideación suicida. El equipo directivo pregunta cuánto reduce el Plan de Seguridad con seguimiento telefónico (SPI+) las conductas suicidas a seis meses según la evidencia. La encargada debe citar el efecto y la fuente antes de decidir si escala la intervención a todo el sector clínico del CESFAM comunal.",
    opciones: [
      "Reduce un 20% las conductas suicidas a doce meses, con evidencia limitada para contextos de atención primaria chilena.",
      "Reduce un 45% las conductas suicidas a seis meses, pero solo en pacientes con intento previo y diagnóstico dual.",
      "Reduce un 45% las conductas suicidas a seis meses (OR 0,56) y más que duplica la asistencia a tratamiento ambulatorio.",
      "Reduce un 60% las conductas suicidas a seis meses, con efecto solo en pacientes que completan las seis sesiones."
    ],
    correcta: 2,
    explicacion: "El Plan de Seguridad con seguimiento telefónico estructurado (SPI+) reduce un 45% las conductas suicidas a seis meses (OR 0,56) y más que duplica la probabilidad de asistir a tratamiento ambulatorio (OR 2,06). Las cifras de 20%, 60% o la restricción a subgrupos no corresponden a la evidencia del SPI+."
  },
  {
    id: "CLIN-15",
    area: "clinica",
    subtema: "SPI+: adherencia ambulatoria OR 2,06",
    dificultad: "alta",
    caso: "Una enfermera de salud mental implementa el Plan de Seguridad con seguimiento telefónico en pacientes dados de alta por intento. El jefe de programa cuestiona si la intervención mejora la adherencia a tratamiento ambulatorio además de reducir conductas suicidas. La enfermera debe responder con el dato exacto y la implicancia para el servicio clínico local de salud mental en el territorio.",
    opciones: [
      "Duplica la asistencia ambulatoria (OR 1,06) y reduce 20% las conductas a seis meses según el SPI+ clínico.",
      "Más que duplica la probabilidad de asistir a tratamiento ambulatorio (OR 2,06), junto con reducir 45% las conductas suicidas.",
      "Aumenta levemente la asistencia ambulatoria (OR 1,20) y reduce 30% las conductas a doce meses según el SPI+.",
      "Mantiene igual la asistencia ambulatoria y reduce 45% las conductas solo en pacientes con intento previo grave documentado."
    ],
    correcta: 1,
    explicacion: "El SPI+ más que duplica la probabilidad de asistir a tratamiento ambulatorio (OR 2,06) y reduce un 45% las conductas suicidas a seis meses (OR 0,56). Las cifras de OR 1,06, 1,20, 20% o 30% no corresponden a la evidencia, y limitar el efecto a pacientes con intento previo grave desconoce el alcance de la intervención."
  },
  {
    id: "CLIN-16",
    area: "clinica",
    subtema: "Seguimiento telefónico estructurado antes de 72 h",
    dificultad: "media",
    caso: "Una paciente de 52 años egresa de hospitalización por ideación suicida. El protocolo del servicio exige seguimiento telefónico estructurado tras el alta y contacto antes de 72 horas. La enfermera a cargo debe definir el contenido mínimo de la llamada y el plazo en que debe realizarse para cumplir el estándar de continuidad de cuidados vigente.",
    opciones: [
      "Llamada informal sin estructura fija, en cualquier momento dentro del mes, centrada solo en confirmar que la paciente sigue viva.",
      "Llamada única a las dos semanas, con preguntas abiertas sobre ánimo y sin registro escrito de la evaluación.",
      "Llamada a las 24 horas, centrada en adherencia farmacológica y en la confirmación de la cita de control.",
      "Llamada estructurada antes de 72 horas, con registro de ideación, medios, red, adherencia y Plan de Seguridad activo."
    ],
    correcta: 3,
    explicacion: "El estándar de continuidad de cuidados exige contacto estructurado antes de 72 horas tras el alta, con evaluación de ideación, acceso a medios, red de apoyo, adherencia y vigencia del Plan de Seguridad. Llamadas informales, únicas a las dos semanas o centradas solo en adherencia no cumplen el estándar de seguimiento."
  },
  {
    id: "CLIN-17",
    area: "clinica",
    subtema: "Visita domiciliaria en 24 h tras dos llamadas fallidas",
    dificultad: "alta",
    caso: "Hombre de 60 años egresado por intento suicida no responde a dos llamadas telefónicas consecutivas del equipo de seguimiento. El protocolo del servicio contempla contacto telefónico estructurado y visita domiciliaria en 24 horas si no se logra comunicación. La coordinadora debe decidir el siguiente paso y el plazo máximo para ejecutarlo según la norma vigente de continuidad de cuidados clínica.",
    opciones: [
      "Realizar visita domiciliaria en un plazo máximo de 24 horas, tras dos intentos telefónicos fallidos y documentados claramente.",
      "Continuar llamando cada 48 horas hasta lograr contacto, sin necesidad de visita domiciliaria según el protocolo clínico nacional vigente.",
      "Cerrar el contacto y registrar inasistencia, porque el paciente no respondió y no hay obligación de insistir telefónicamente.",
      "Derivar a urgencia de inmediato por riesgo inminente, sin intentar nuevo contacto telefónico ni visita domiciliaria posterior alguna."
    ],
    correcta: 0,
    explicacion: "El estándar de continuidad de cuidados indica que, si no se logra contacto telefónico, se realiza un segundo intento y, si persiste el fracaso, una visita domiciliaria en un plazo máximo de 24 horas. Cerrar el contacto, seguir llamando cada 48 horas o derivar a urgencia sin evaluación contravienen el protocolo."
  },
  {
    id: "CLIN-18",
    area: "clinica",
    subtema: "Alta sin derivación efectiva a centro comunitario",
    dificultad: "alta",
    caso: "Mujer de 47 años es dada de alta de una unidad de cuidados intensivos tras intento suicida con alta letalidad. El informe de alta indica control por psiquiatría en tres meses y no registra derivación a centro comunitario. La paciente vive sola y no tiene contacto con CESFAM. El supervisor debe evaluar la calidad de la continuidad clínica del caso.",
    opciones: [
      "Considerar adecuada la continuidad porque el control por psiquiatría en tres meses cubre la ventana crítica post-alta completa.",
      "Solicitar derivación a CESFAM solo si la paciente consulta espontáneamente por algún síntoma en los próximos meses siguientes.",
      "Considerar inadecuada la continuidad y asegurar derivación efectiva a centro comunitario con contacto antes de 72 horas clínico.",
      "Mantener el plan de control por psiquiatría y añadir una llamada telefónica informal a los dos meses de evolución."
    ],
    correcta: 2,
    explicacion: "El alta sin derivación efectiva a centro comunitario ni contacto antes de 72 horas configura una falla de continuidad, especialmente tras intento de alta letalidad y en paciente que vive sola. El control psiquiátrico a tres meses no cubre la ventana crítica. Una llamada informal a dos meses no reemplaza el seguimiento estructurado."
  },
  {
    id: "CLIN-19",
    area: "clinica",
    subtema: "Persona mayor post-egreso: 1 de cada 5 reitera",
    dificultad: "alta",
    caso: "Mujer de 71 años egresa de hospitalización tras intento suicida por ingestión de fármacos. Vive sola, viuda, con artrosis y sin red presencial. El equipo de geriatría pregunta cuál es la probabilidad de reiteración del intento tras el egreso en personas mayores hospitalizadas en Chile. La residente debe responder con la cifra nacional publicada según la evidencia clínica actual.",
    opciones: [
      "Una de cada diez personas mayores hospitalizadas reitera el intento tras el egreso, según registros nacionales clínicos oficiales.",
      "Cerca de una de cada cinco personas mayores hospitalizadas reitera el intento tras el egreso, según registros nacionales.",
      "Una de cada tres personas mayores hospitalizadas reitera el intento tras el egreso, con mayor frecuencia en los primeros seis meses.",
      "Una de cada veinte personas mayores hospitalizadas reitera el intento tras el egreso, concentrado en quienes viven solas."
    ],
    correcta: 1,
    explicacion: "En personas mayores hospitalizadas en Chile, cerca de una de cada cinco reiteró el intento tras el egreso. Los precipitantes más citados fueron conflictos familiares y emociones adversas. Las cifras de una de cada diez, tres o veinte no corresponden a la evidencia nacional y subestiman o sobrestiman el riesgo."
  },
  {
    id: "CLIN-20",
    area: "clinica",
    subtema: "Ventana post-alta con ideación al ingreso: 2.078",
    dificultad: "alta",
    caso: "Hombre de 39 años egresa de hospitalización psiquiátrica. El ingreso fue por ideación suicida con plan y no por intento. El equipo de investigación del servicio revisa la tasa de suicidio a tres meses según el motivo de ingreso y pregunta cuál corresponde a este caso. El médico debe precisar la cifra exacta y su implicancia clínica para el seguimiento.",
    opciones: [
      "Tasa de 1.132 por 100.000 personas-año, porque no hubo intento previo ni conducta suicida al ingreso documentada en el episodio.",
      "Tasa de 1.132 por 100.000 personas-año, porque el motivo de ingreso no modifica el riesgo a tres meses.",
      "Tasa de 2.078 por 100.000 personas-año, porque todo egreso psiquiátrico comparte el mismo riesgo a tres meses clínico.",
      "Tasa de 2.078 por 100.000 personas-año, porque el ingreso fue por ideación suicida con plan específico al ingreso."
    ],
    correcta: 3,
    explicacion: "La tasa a tres meses posteriores al alta es 2.078 por 100.000 personas-año cuando el ingreso fue por ideación o conducta suicida, y 1.132 cuando no lo fue. El caso corresponde al primer escenario. Aplicar 1.132 o atribuir el mismo riesgo a todo egreso subestima la ventana crítica en este paciente."
  },
  {
    id: "CLIN-21",
    area: "clinica",
    subtema: "ISRS como primera línea en depresión moderada/grave",
    dificultad: "media",
    caso: "Mujer de 35 años presenta episodio depresivo moderado con ideación suicida pasiva y sin intentos previos. El médico general debe iniciar tratamiento farmacológico. La paciente pregunta por qué no se le indica un antidepresivo tricíclico, que su madre usó durante años. El médico debe fundamentar la elección de primera línea según la guía AUGE para depresión en adultos mayores de 15 años.",
    opciones: [
      "Indicar un ISRS como primera línea en episodios moderados y graves, por eficacia y perfil de seguridad clínica.",
      "Indicar un tricíclico como primera línea porque la madre respondió bien y hay antecedente familiar de respuesta documentado.",
      "Indicar benzodiacepinas como monoterapia inicial para controlar la ideación pasiva mientras se decide el antidepresivo adecuado para la paciente.",
      "Indicar antidepresivo tricíclico por su mayor potencia en episodios moderados con ideación suicida pasiva clínicamente en este caso."
    ],
    correcta: 0,
    explicacion: "La Guía Clínica AUGE de depresión establece que en episodios moderados y graves el medicamento de primera línea es un ISRS; los tricíclicos no son de primera línea. El antecedente familiar de respuesta no modifica esa indicación, y las benzodiacepinas no son monoterapia inicial. La elección debe fundamentarse en eficacia y seguridad."
  },
  {
    id: "CLIN-22",
    area: "clinica",
    subtema: "Fluoxetina en adolescentes: 10 a 60 mg",
    dificultad: "alta",
    caso: "Adolescente mujer de 16 años con depresión moderada y autolesiones no suicidas recurrentes. La psiquiatra infantil decide iniciar fluoxetina. La madre pregunta por la dosis inicial, el rango máximo y la necesidad de control clínico durante las primeras semanas. La psiquiatra debe responder con los datos exactos de la guía clínica chilena para adolescentes y su seguimiento clínico ambulatorio.",
    opciones: [
      "Iniciar fluoxetina en 20 mg diarios y aumentar hasta 80 mg según respuesta y tolerancia clínica observada en consulta.",
      "Iniciar fluoxetina en 5 mg diarios y aumentar lentamente hasta un máximo de 30 mg según respuesta clínica.",
      "Iniciar fluoxetina en 10 mg diarios y aumentar gradualmente hasta un máximo de 60 mg según respuesta clínica.",
      "Iniciar fluoxetina en 15 mg diarios y aumentar hasta 45 mg solo si persisten síntomas depresivos a las dos semanas."
    ],
    correcta: 2,
    explicacion: "En adolescentes con depresión moderada y grave, la fluoxetina se inicia en 10 mg diarios y se aumenta gradualmente hasta un máximo de 60 mg según respuesta. Las dosis de 5, 15 o 20 mg iniciales con máximos de 30, 45 u 80 mg no corresponden a la recomendación de la guía clínica para adolescentes."
  },
  {
    id: "CLIN-23",
    area: "clinica",
    subtema: "Activación inicial: no suspender el antidepresivo",
    dificultad: "alta",
    caso: "Hombre de 22 años inicia sertralina 50 mg por depresión mayor con ideación suicida pasiva. A los cinco días refiere inquietud, ansiedad y pensamientos de muerte más intensos. La madre exige suspender el antidepresivo. El médico debe decidir la conducta correcta y explicar el riesgo de suspender versus ajustar y vigilar durante las primeras semanas de tratamiento clínico ambulatorio correspondiente.",
    opciones: [
      "Suspender la sertralina de inmediato y derivar a urgencia porque la activación inicial indica riesgo inminente de suicidio.",
      "Mantener o ajustar el antidepresivo con seguimiento estrecho, porque el riesgo de depresión no tratada supera el riesgo temporal.",
      "Cambiar a un tricíclico porque la activación inicial sugiere que el ISRS no es eficaz en este paciente joven.",
      "Añadir una benzodiacepina en dosis alta y suspender el antidepresivo hasta que desaparezca la inquietud inicial clínica observada."
    ],
    correcta: 1,
    explicacion: "El riesgo de suicidio asociado a una depresión no tratada es mayor que el riesgo temporal atribuible al inicio de un antidepresivo. No debe omitirse el tratamiento, pero exige seguimiento estrecho en las semanas posteriores al inicio o al aumento de dosis. Suspender de inmediato, cambiar a tricíclico o añadir benzodiacepina en dosis alta son conductas erróneas."
  },
  {
    id: "CLIN-24",
    area: "clinica",
    subtema: "Depresión no tratada vs riesgo temporal del fármaco",
    dificultad: "alta",
    caso: "Mujer de 31 años con depresión mayor severa y antecedente de un intento suicida hace un año. Su médico duda en iniciar antidepresivo por temor a aumentar el riesgo de suicidio durante las primeras semanas. La paciente refiere desesperanza intensa y no tiene plan actual. El médico debe fundamentar la decisión con la evidencia clínica disponible y la literatura científica actual.",
    opciones: [
      "No iniciar antidepresivo hasta que la desesperanza remita espontáneamente, para evitar el riesgo de activación inicial clínica observada.",
      "Iniciar antidepresivo solo si la paciente firma un contrato de no suicidio que garantice adherencia y seguridad clínica.",
      "Iniciar antidepresivo a dosis bajas y suspenderlo si aparece cualquier idea de muerte durante las primeras semanas de tratamiento.",
      "Iniciar antidepresivo con seguimiento estrecho, porque el riesgo de la depresión no tratada supera el riesgo temporal del fármaco."
    ],
    correcta: 3,
    explicacion: "El riesgo de suicidio asociado a una depresión no tratada es mayor que el riesgo temporal atribuible al inicio de un antidepresivo. Por eso el tratamiento no debe omitirse, pero exige seguimiento estrecho en las semanas posteriores al inicio o al aumento de dosis. No iniciar, exigir contrato de no suicidio o suspender ante cualquier idea de muerte son errores."
  },
  {
    id: "CLIN-25",
    area: "clinica",
    subtema: "Mantención 6 a 12 meses post-remisión",
    dificultad: "media",
    caso: "Hombre de 48 años con depresión mayor recurrente logra remisión completa de síntomas tras seis meses de tratamiento con sertralina. Pregunta cuánto tiempo más debe mantener el fármaco y si puede suspenderlo de inmediato. El médico debe indicar la duración mínima del tratamiento de mantención y el seguimiento requerido tras la remisión según la guía AUGE nacional chilena vigente clínica.",
    opciones: [
      "Mantener el antidepresivo de 6 a 12 meses tras la remisión completa y asegurar seguimiento por al menos 6 meses.",
      "Mantener el antidepresivo por 3 meses más y luego suspenderlo gradualmente sin seguimiento clínico adicional programado por el equipo.",
      "Mantener el antidepresivo por 18 meses más y luego suspenderlo sin necesidad de seguimiento clínico posterior programado por el equipo tratante.",
      "Suspender de inmediato porque la remisión completa indica que el episodio depresivo ya se resolvió sin riesgo clínico."
    ],
    correcta: 0,
    explicacion: "El tratamiento farmacológico debe extenderse de 6 a 12 meses después de la remisión completa de síntomas, y toda persona tratada por depresión debe recibir seguimiento por al menos 6 meses desde la remisión total. Suspender de inmediato, mantener 3 meses o 18 meses sin seguimiento no corresponden a la recomendación de la Guía Clínica AUGE."
  },
  {
    id: "CLIN-26",
    area: "clinica",
    subtema: "Depresión resistente: litio, potenciación o TEC",
    dificultad: "alta",
    caso: "Mujer de 45 años con depresión mayor severa no responde a dos antidepresivos en dosis adecuadas y duración suficiente. Persiste con ideación suicida pasiva y síntomas psicóticos leves de culpa. El psiquiatra debe reevaluar el diagnóstico y definir la estrategia de potenciación o cambio. La residente pregunta por las opciones de tercera línea disponibles en la guía AUGE nacional clínica.",
    opciones: [
      "Aumentar la dosis del antidepresivo actual hasta el doble y reevaluar respuesta en cuatro semanas clínicas siguientes.",
      "Cambiar a un tricíclico en monoterapia porque los ISRS no han funcionado en dos intentos previos clínicos documentados.",
      "Reevaluar diagnóstico, sospechar trastorno bipolar o comorbilidad y considerar litio, potenciación o TEC según el caso clínico individual.",
      "Indicar terapia electroconvulsiva de inmediato sin reevaluar diagnóstico ni sospechar trastorno bipolar o comorbilidad clínica asociada al cuadro."
    ],
    correcta: 2,
    explicacion: "En depresiones resistentes o refractarias se debe reevaluar el diagnóstico, sospechar trastorno bipolar, comorbilidad o trastorno de personalidad, y optimizar dosis, cambiar antidepresivo o potenciar con litio, litiorinona o un segundo antidepresivo; en la depresión grave resistente puede utilizarse terapia electroconvulsiva modificada. Aumentar dosis sin reevaluar o cambiar a tricíclico en monoterapia no es la estrategia recomendada."
  },
  {
    id: "CLIN-27",
    area: "clinica",
    subtema: "Psicosis de culpa y ruina: riesgo crítico",
    dificultad: "alta",
    caso: "Mujer de 52 años con depresión mayor severa presenta síntomas psicóticos congruentes de culpa y ruina: sostiene que arruinó a su familia y que todos perderán la casa. C-SSRS tipo 4, sin plan específico. El residente propone mantener tratamiento ambulatorio porque no hay plan. La supervisora debe corregir la formulación de riesgo clínica del caso con especial cautela y reevaluar.",
    opciones: [
      "Mantener tratamiento ambulatorio porque no hay plan específico y la ideación es de tipo 4 sin intención clara.",
      "Reevaluar el riesgo con especial cautela y considerar hospitalización por psicosis de culpa y ruina con ideación tipo 4.",
      "Aumentar el antidepresivo y citar en dos semanas, porque los síntomas psicóticos no modifican el riesgo suicida clínico.",
      "Derivar a urgencia de inmediato porque todo síntoma psicótico de culpa implica riesgo suicida inminente con plan definido."
    ],
    correcta: 1,
    explicacion: "Los síntomas psicóticos de culpa o ruina se asocian a riesgo crítico y exigen reevaluar el riesgo con especial cautela, porque el juicio sobre la propia situación puede estar distorsionado. El tipo 4 con psicosis de culpa y ruina justifica considerar hospitalización. Mantener ambulatorio, aumentar y citar o derivar por equivalencia automática son errores."
  },
  {
    id: "CLIN-28",
    area: "clinica",
    subtema: "Minimización: informante colateral y revisión del domicilio",
    dificultad: "media",
    caso: "Hombre de 40 años egresado tras intento suicida minimiza el episodio: dice que fue un error y que no era para tanto. Vive con su pareja, quien no fue entrevistada. El médico de turno considera que el relato tranquilizador permite alta sin más evaluación. La supervisora debe corregir la conducta y solicitar información adicional antes del alta clínica del caso.",
    opciones: [
      "Aceptar el relato del paciente porque la minimización es un mecanismo de defensa que no altera el riesgo real.",
      "Citar a control en dos semanas y entrevistar a la pareja solo si el paciente lo autoriza expresamente.",
      "Aplicar nuevamente la C-SSRS y otorgar alta si el resultado es negativo, sin contactar a la pareja clínicamente.",
      "Convocar a informante colateral, revisar el domicilio y no cerrar el contacto sin completar la evaluación de riesgo."
    ],
    correcta: 3,
    explicacion: "Cuando el paciente minimiza o evade el episodio reciente, el riesgo real puede estar subestimado: deben convocarse informantes colaterales y revisarse el domicilio. Aceptar el relato tranquilizador, citar sin entrevista o repetir la escala sin contacto con la pareja perpetúan la subestimación del riesgo."
  },
  {
    id: "CLIN-29",
    area: "clinica",
    subtema: "Tricíclicos no son primera línea",
    dificultad: "media",
    caso: "Hombre de 58 años con depresión mayor moderada y antecedente de arritmia en tratamiento cardiológico. El médico residente propone iniciar amitriptilina porque es un fármaco conocido y de bajo costo. El paciente además refiere insomnio y ansiedad leve asociada. El psiquiatra supervisor debe corregir la indicación según la Guía Clínica AUGE y el perfil de seguridad del paciente clínico individual.",
    opciones: [
      "Indicar un ISRS como primera línea y evitar tricíclicos por el antecedente de arritmia y el perfil de seguridad.",
      "Indicar amitriptilina en dosis baja porque el costo es menor y la arritmia está controlada por cardiología tratante.",
      "Indicar amitriptilina y solicitar electrocardiograma de control semanal para monitorizar el efecto cardiológico del fármaco en el paciente.",
      "Indicar un tricíclico de nueva generación porque los ISRS no son eficaces en pacientes con arritmia cardíaca documentada."
    ],
    correcta: 0,
    explicacion: "La Guía Clínica AUGE establece que en episodios moderados y graves el medicamento de primera línea es un ISRS; los antidepresivos tricíclicos no son de primera línea. El antecedente de arritmia refuerza la evitación de tricíclicos por su perfil de seguridad. Indicar amitriptilina por costo o monitorizar con electrocardiograma no corresponde a la recomendación."
  },
  {
    id: "CLIN-30",
    area: "clinica",
    subtema: "Seguimiento mínimo 6 meses post-remisión",
    dificultad: "media",
    caso: "Mujer de 37 años completó tratamiento por depresión mayor con remisión total de síntomas hace un mes. Su médico de familia pregunta hasta cuándo debe mantener el seguimiento clínico y si basta el control anual habitual. La paciente refiere sentirse bien y no presenta ideación actual. El médico debe indicar el estándar mínimo de seguimiento según la guía clínica AUGE.",
    opciones: [
      "Mantener seguimiento por al menos 3 meses desde la remisión total y luego derivar al control anual habitual.",
      "Mantener seguimiento por al menos 12 meses desde la remisión total, con controles mensuales obligatorios clínicos presenciales programados.",
      "Mantener seguimiento por al menos 6 meses desde la remisión total, según la recomendación de la guía clínica.",
      "Mantener seguimiento solo si reaparecen síntomas depresivos, porque la remisión total indica riesgo clínico suicida actualmente documentado."
    ],
    correcta: 2,
    explicacion: "Toda persona tratada por depresión debe recibir seguimiento por al menos 6 meses desde la remisión total. El control anual habitual no cumple ese estándar, y mantener 3 meses o 12 meses con controles mensuales obligatorios no corresponde a la recomendación. La remisión total no elimina la necesidad de seguimiento."
  },
  {
    id: "CLIN-31",
    area: "clinica",
    subtema: "Persona mayor post-egreso: medidas prioritarias",
    dificultad: "alta",
    caso: "Mujer de 74 años egresa de hospitalización tras intento suicida por sobredosis de benzodiacepinas. Vive sola, con hipertensión y artrosis. El equipo de salud mental del hospital pregunta por el riesgo de reiteración en personas mayores hospitalizadas en Chile y por las medidas prioritarias al alta. La residente debe responder con la cifra y la conducta clínica correspondiente al caso.",
    opciones: [
      "Una de cada diez personas mayores reitera el intento; basta control ambulatorio habitual y retiro de fármacos del domicilio.",
      "Cerca de una de cada cinco reitera el intento; se requiere Plan de Seguridad, retiro de medios y seguimiento domiciliario.",
      "Una de cada tres personas mayores reitera el intento; se requiere hospitalización prolongada hasta estabilización completa clínica del cuadro.",
      "Una de cada veinte personas mayores reitera el intento; basta derivación a CESFAM con control en un mes."
    ],
    correcta: 1,
    explicacion: "En personas mayores hospitalizadas en Chile, cerca de una de cada cinco reiteró el intento tras el egreso, con conflictos familiares y emociones adversas como precipitantes más citados. Requiere Plan de Seguridad, retiro de medios y seguimiento domiciliario. Las cifras de una de cada diez, tres o veinte y el control habitual subestiman o sobrestiman el riesgo."
  },
  {
    id: "CLIN-32",
    area: "clinica",
    subtema: "Duelo complicado a 14 meses",
    dificultad: "alta",
    caso: "Mujer de 66 años consulta en CESFAM por tristeza persistente a 14 meses de la muerte súbita de su esposo. Evita el dormitorio matrimonial, guarda su ropa intacta y no retoma actividades sociales. PHQ-9 de 16, ítem 9 en 1. El médico debe diferenciar duelo complicado de depresión mayor y definir la conducta clínica correspondiente al caso en atención primaria.",
    opciones: [
      "Descartar duelo complicado porque han transcurrido menos de dos años desde la muerte del esposo fallecido recientemente.",
      "Indicar solo antidepresivo y citar en tres meses, porque el duelo no requiere intervención psicoterapéutica específica clínica adicional.",
      "Considerar duelo normal y derivar a grupo de apoyo comunitario sin evaluar riesgo suicida ni síntomas depresivos actuales.",
      "Diagnosticar duelo complicado, evaluar riesgo suicida y ofrecer psicoterapia específica junto al tratamiento antidepresivo en APS."
    ],
    correcta: 3,
    explicacion: "El duelo complicado se caracteriza por evitación, llanto diario, estancamiento y aislamiento a los 12 meses o más, y actúa como factor de riesgo independiente que amplifica la vulnerabilidad de la depresión. Corresponde diagnosticarlo, evaluar riesgo suicida y ofrecer psicoterapia específica junto al antidepresivo. Descartarlo por tiempo, indicar solo fármaco o derivar sin evaluación son errores."
  },
  {
    id: "CLIN-33",
    area: "clinica",
    subtema: "Dolor crónico y carga percibida en persona mayor",
    dificultad: "alta",
    caso: "Hombre de 70 años con artrosis severa y dolor crónico 8/10 consulta por desesperanza. Refiere ser carga para su hija y que preferiría no despertar. Vive con su hija, quien controla su medicación. PHQ-9 de 15, ítem 9 en 1; C-SSRS tipo 1. El médico debe formular el riesgo considerando dolor, carga percibida y red de apoyo familiar disponible actualmente.",
    opciones: [
      "Formular riesgo al menos moderado-alto y no minimizar la ideación pasiva en persona mayor con dolor y carga percibida.",
      "Formular riesgo bajo porque no hay plan ni intención y la hija controla la medicación del paciente actualmente.",
      "Indicar solo aumento de analgésico y citar en un mes, porque la ideación pasiva no requiere evaluación adicional.",
      "Derivar a urgencia de inmediato porque la ideación pasiva en persona mayor equivale a riesgo crítico con plan."
    ],
    correcta: 0,
    explicacion: "En una persona mayor con aislamiento, duelo o dolor crónico, la ideación pasiva no se minimiza: el riesgo es al menos moderado-alto y requiere intervención activa sobre el duelo, la red y el dolor. Formular riesgo bajo, indicar solo analgésico o derivar a urgencia sin plan subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-34",
    area: "clinica",
    subtema: "NSSI recurrente en adolescente",
    dificultad: "alta",
    caso: "Adolescente mujer de 15 años presenta tres episodios de cortes superficiales en antebrazo en dos meses. Niega intención de morir, pero reconoce ideación recurrente de desaparecer. La madre minimiza las lesiones como llamados de atención. La psicóloga debe evaluar riesgo suicida y diferenciar NSSI de intento suicida y definir el plan de intervención clínica ambulatoria del caso en consulta inicial.",
    opciones: [
      "Clasificar como intento suicida porque toda autolesión implica intención de morir y requiere hospitalización clínica obligatoria del caso.",
      "Clasificar como NSSI sin explorar ideación ni plan, porque la paciente niega intención de morir en la entrevista.",
      "Explorar ideación con C-SSRS, no minimizar la NSSI y formular riesgo considerando que predice intento suicida posterior.",
      "Derivar a urgencia porque la NSSI recurrente equivale a intento suicida y requiere observación psiquiátrica inmediata en unidad de agudos."
    ],
    correcta: 2,
    explicacion: "La NSSI no es un intento suicida, pero predice intento posterior y obliga a explorar ideación, plan y acceso a medios. Corresponde aplicar C-SSRS, no minimizar la conducta y formular el riesgo considerando su valor predictivo. Clasificarla como intento, descartarla sin explorar o derivar por equivalencia automática son errores."
  },
  {
    id: "CLIN-35",
    area: "clinica",
    subtema: "NSSI: valor predictivo de intento posterior",
    dificultad: "media",
    caso: "Hombre de 19 años consulta por cortes recurrentes en muslos sin intención de morir. Refiere que lo hace para calmar angustia y que nunca ha intentado suicidarse. No hay ideación actual ni plan. El médico de urgencia pregunta si la NSSI requiere evaluación de riesgo suicida o si puede manejarse solo como síntoma de regulación emocional en consulta ambulatoria clínica.",
    opciones: [
      "No requiere evaluación de riesgo suicida porque la NSSI no tiene intención de morir y es solo regulación emocional.",
      "Requiere evaluar ideación, plan y acceso a medios, porque la NSSI predice intento suicida posterior de forma consistente.",
      "Requiere derivación inmediata a urgencia psiquiátrica porque toda NSSI equivale a un intento suicida encubierto clínicamente documentado en el caso.",
      "Requiere solo tratamiento sintomático de la angustia, sin preguntar por ideación suicida ni por acceso a medios letales."
    ],
    correcta: 1,
    explicacion: "La NSSI no es un intento suicida, pero predice intento posterior y obliga a explorar ideación, plan y acceso a medios. No preguntar por riesgo suicida, derivar por equivalencia automática o limitarse al tratamiento sintomático son errores que subestiman o sobredimensionan el riesgo. Corresponde evaluación estructurada con C-SSRS."
  },
  {
    id: "CLIN-36",
    area: "clinica",
    subtema: "Ideación pasiva en persona mayor no se minimiza",
    dificultad: "media",
    caso: "Mujer de 80 años viuda, con artrosis y pérdida auditiva, consulta en CESFAM por cansancio. Dice que preferiría no despertar y que ya no le encuentra sentido a nada. Vive sola; hija en otra región con contacto telefónico semanal. PHQ-9 de 14, ítem 9 en 1. El médico debe decidir si se trata de cansancio propio de la edad o de ideación suicida.",
    opciones: [
      "Interpretar como cansancio propio de la edad y reevaluar en tres meses sin aplicar C-SSRS ni explorar medios.",
      "Indicar suplemento vitamínico y citar en un mes, porque la ideación pasiva en personas mayores no es relevante.",
      "Derivar a urgencia porque toda verbalización de deseo de no despertar equivale a ideación activa con plan definido.",
      "Evaluar como ideación suicida pasiva, aplicar C-SSRS y no minimizarla en persona mayor con aislamiento y duelo reciente."
    ],
    correcta: 3,
    explicacion: "En la persona mayor, el deseo de no despertar nunca se interpreta como propio de la edad: se evalúa como ideación suicida en contexto de duelo, dolor y aislamiento. Corresponde aplicar C-SSRS y no minimizar. Interpretar como cansancio, indicar suplemento o derivar por equivalencia automática subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-37",
    area: "clinica",
    subtema: "Aislamiento, duelo y dolor: riesgo moderado-alto",
    dificultad: "alta",
    caso: "Hombre de 77 años viudo hace 18 meses, con dolor lumbar crónico y escasa red social. Consulta por insomnio y anorexia con pérdida de 5 kg. Refiere pensamientos de que sería mejor no estar. C-SSRS tipo 1. El médico de familia debe formular el nivel de riesgo y decidir la derivación clínica correspondiente al caso en atención primaria chilena ambulatoria.",
    opciones: [
      "Formular riesgo moderado-alto por duelo, dolor, aislamiento e ideación pasiva, y derivar a salud mental comunitaria con prioridad.",
      "Formular riesgo bajo porque la ideación es pasiva, sin plan, y el paciente acude regularmente a control médico.",
      "Formular riesgo crítico y derivar a urgencia porque la ideación pasiva en persona mayor equivale a plan definido.",
      "Indicar solo antidepresivo y citar en un mes, sin evaluar duelo ni red de apoyo ni riesgo suicida."
    ],
    correcta: 0,
    explicacion: "En una persona mayor con aislamiento, duelo complicado o dolor crónico, la ideación pasiva no se minimiza: el riesgo es al menos moderado-alto y requiere intervención activa sobre el duelo, la red y el dolor. Formular riesgo bajo, derivar a urgencia sin plan o indicar solo antidepresivo subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-38",
    area: "clinica",
    subtema: "Adolescente con ciberacoso y NSSI",
    dificultad: "alta",
    caso: "Adolescente mujer de 14 años consulta en COSAM por aislamiento y caída del rendimiento. Refiere ciberacoso sostenido en redes sociales y exclusión del grupo de pares. Presenta ideación recurrente de desaparecer y dos episodios de NSSI. No hay intento previo. La psicóloga debe formular el riesgo e integrar el contexto escolar en la formulación de riesgo clínica correspondiente al caso.",
    opciones: [
      "Formular riesgo bajo porque no hay intento previo ni plan activo, y derivar solo a taller de habilidades sociales.",
      "Formular riesgo alto y derivar a urgencia porque el ciberacoso equivale a intento suicida en adolescentes clínicamente documentado.",
      "Formular riesgo moderado-alto por ciberacoso, NSSI e ideación recurrente, y coordinar con la escuela en 24 horas clínicamente.",
      "Formular riesgo moderado y citar en un mes, sin coordinar con la escuela ni explorar acceso a medios en el domicilio."
    ],
    correcta: 2,
    explicacion: "El ciberacoso sostenido, la exclusión y las NSSI recurrentes elevan el riesgo más allá de lo que sugeriría la sola sintomatología depresiva. Corresponde formular riesgo moderado-alto y coordinar con la escuela en 24 horas. Formular riesgo bajo, derivar a urgencia por equivalencia o citar en un mes sin coordinar subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-39",
    area: "clinica",
    subtema: "Viudez, dependencia funcional y carga percibida",
    dificultad: "media",
    caso: "Mujer de 72 años viuda hace dos años, con limitación funcional por artrosis y dependencia parcial para actividades básicas. Vive con su hijo, quien trabaja todo el día. Refiere sentirse una carga y tener pensamientos de no despertar. PHQ-9 de 13, ítem 9 en 1. La enfermera de CESFAM debe decidir la conducta inicial clínica correspondiente al caso en consulta.",
    opciones: [
      "Indicar solo antidepresivo y citar en tres meses, porque la ideación pasiva en persona mayor con dependencia es esperable.",
      "Evaluar con C-SSRS, no minimizar la carga percibida y coordinar plan de cuidados con el hijo y la red de apoyo.",
      "Derivar a urgencia de inmediato porque la dependencia funcional equivale a riesgo crítico con plan suicida clínicamente definido.",
      "Formular riesgo bajo porque no hay plan ni intención y la paciente vive acompañada de su hijo adulto."
    ],
    correcta: 1,
    explicacion: "La carga percibida y la dependencia funcional en una persona mayor viuda con dolor y aislamiento relativo elevan el riesgo. Corresponde aplicar C-SSRS, no minimizar la ideación pasiva y coordinar plan de cuidados con el hijo y la red de apoyo. Indicar solo antidepresivo, derivar a urgencia o formular riesgo bajo subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-40",
    area: "clinica",
    subtema: "Perfeccionismo y presión académica en adolescente",
    dificultad: "media",
    caso: "Adolescente hombre de 17 años, estudiante de liceo de alta exigencia, consulta por insomnio y ansiedad. Refiere que si no obtiene puntaje alto en la PAES no valdrá nada. Presenta ideación pasiva y autolesiones leves. No hay intento previo. El orientador lo deriva a COSAM. El psicólogo debe formular el riesgo e integrar el contexto académico clínico correspondiente al caso.",
    opciones: [
      "Formular riesgo bajo porque no hay intento previo ni plan y el rendimiento académico es solo una preocupación vocacional.",
      "Derivar a urgencia porque el perfeccionismo académico equivale a ideación activa con plan específico de suicidio clínicamente documentado.",
      "Indicar solo técnicas de estudio y citar en tres meses, sin evaluar ideación ni autolesiones ni contexto familiar.",
      "Formular riesgo moderado-alto por perfeccionismo, ideación pasiva y autolesiones, e integrar contexto académico y familiar clínico en la formulación."
    ],
    correcta: 3,
    explicacion: "El perfeccionismo autoimpuesto, la presión académica y las autolesiones elevan el riesgo más allá de la sintomatología ansiosa. Corresponde formular riesgo moderado-alto e integrar el contexto académico y familiar. Formular riesgo bajo, derivar a urgencia por equivalencia o indicar solo técnicas de estudio subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-41",
    area: "clinica",
    subtema: "Criterios AUGE de hospitalización",
    dificultad: "alta",
    caso: "Mujer de 30 años con depresión mayor y intento suicida por ingestión de fármacos hace 48 horas. El intento fue de alta letalidad, requirió observación en urgencia. Vive sola, sin red de apoyo y con comorbilidad psiquiátrica descompensada. El médico debe decidir si indica hospitalización según los criterios de la Guía Clínica AUGE en atención secundaria chilena correspondiente al caso.",
    opciones: [
      "Hospitalizar porque hay alta letalidad del intento, red de apoyo nula y comorbilidad psiquiátrica descompensada clínica documentada en el caso.",
      "Mantener en observación ambulatoria porque el intento fue hace 48 horas y la paciente está estabilizada clínicamente en urgencia.",
      "Derivar a CESFAM con control en una semana porque no hay ideación activa actual y el intento ya pasó.",
      "Indicar alta con Plan de Seguridad porque la paciente colabora y no verbaliza plan suicida actual clínico en la entrevista."
    ],
    correcta: 0,
    explicacion: "La Guía Clínica AUGE establece criterios de hospitalización: alta letalidad del intento, intentos previos, red de apoyo escasa o nula y enfermedad psiquiátrica comórbida descompensada. El caso cumple tres de ellos. Mantener ambulatoria, derivar a CESFAM o dar alta con Plan de Seguridad sin hospitalizar omite el estándar mínimo de calidad clínica."
  },
  {
    id: "CLIN-42",
    area: "clinica",
    subtema: "Alta letalidad del método y ausencia de arrepentimiento",
    dificultad: "alta",
    caso: "Hombre de 45 años es evaluado en urgencia tras intento suicida con arma de fuego. El intento fue interrumpido por terceros y no requirió cirugía. No hay ideación activa actual, pero persiste desesperanza y niega arrepentimiento. Vive con hermano. El médico debe decidir la conducta según la letalidad del método y los criterios AUGE clínicos correspondientes al caso en urgencia.",
    opciones: [
      "Dar alta con Plan de Seguridad porque no hay ideación activa actual y el intento fue interrumpido por terceros.",
      "Derivar a CESFAM con control en 72 horas porque el intento no requirió cirugía ni cuidados intensivos clínicos.",
      "Hospitalizar por alta letalidad del método y ausencia de arrepentimiento, según criterios AUGE de hospitalización clínica documentada en el caso.",
      "Mantener en observación de urgencia por 24 horas y luego alta si persiste sin ideación activa ni plan."
    ],
    correcta: 2,
    explicacion: "La alta letalidad del método, la ausencia de arrepentimiento y la persistencia de desesperanza son criterios de hospitalización según la Guía Clínica AUGE. El método violento y el rechazo de ayuda son indicaciones de hospitalización perentoria. Dar alta, derivar a CESFAM u observar 24 horas sin hospitalizar subestiman el riesgo."
  },
  {
    id: "CLIN-43",
    area: "clinica",
    subtema: "Restricción de medios: retiro o resguardo temporal",
    dificultad: "alta",
    caso: "Mujer de 38 años con ideación suicida activa tipo 3 y acceso a fármacos acumulados en el domicilio. Vive con su pareja, quien no sabe que tiene medicamentos guardados. La paciente acepta Plan de Seguridad pero se niega a entregar los fármacos. El médico debe decidir cómo proceder con la restricción de medios en consulta ambulatoria clínica correspondiente al caso.",
    opciones: [
      "Aceptar la negativa porque la paciente firmó el Plan de Seguridad y confía en su promesa de no usar los fármacos.",
      "Coordinar retiro o resguardo temporal de los fármacos con la pareja, porque la restricción de medios es la intervención más eficaz.",
      "Indicar solo aumento de antidepresivo y reevaluar en dos semanas, sin intervenir sobre el acceso a los fármacos.",
      "Derivar a urgencia de inmediato porque la negativa a entregar los fármacos configura riesgo crítico inminente clínico documentado."
    ],
    correcta: 1,
    explicacion: "La restricción de medios es la intervención ambiental con mayor evidencia; no se confía en la promesa de no usarlos. Corresponde coordinar retiro o resguardo temporal con un adulto responsable, en este caso la pareja. Aceptar la negativa, solo aumentar el antidepresivo o derivar a urgencia sin evaluación subestiman o sobredimensionan el riesgo."
  },
  {
    id: "CLIN-44",
    area: "clinica",
    subtema: "Rechazo del contrato de no suicidio",
    dificultad: "media",
    caso: "Hombre de 34 años con ideación suicida activa tipo 4 y desesperanza intensa. El residente propone firmar un contrato de no suicidio como condición para el alta. La supervisora debe corregir la propuesta y explicar por qué el contrato no reemplaza el Plan de Seguridad de Stanley y Brown en consulta ambulatoria de salud mental pública chilena.",
    opciones: [
      "Aceptar el contrato de no suicidio porque la firma compromete al paciente y reduce el riesgo durante las primeras semanas.",
      "Firmar el contrato de no suicidio y complementarlo con una llamada telefónica informal a los dos meses de evolución.",
      "Sustituir el contrato por una promesa verbal del paciente y citarlo en control en un mes clínico ambulatorio.",
      "Rechazar el contrato de no suicidio y usar Plan de Seguridad escrito de Stanley y Brown con seis pasos."
    ],
    correcta: 3,
    explicacion: "El Plan de Seguridad de Stanley y Brown ordena seis pasos y no es un contrato de no suicidio: esos contratos no funcionan y no tienen respaldo empírico. Corresponde rechazar el contrato y usar Plan de Seguridad escrito. Aceptarlo, complementarlo con llamada informal o sustituirlo por promesa verbal son errores que carecen de respaldo."
  },
  {
    id: "CLIN-45",
    area: "clinica",
    subtema: "Línea *4141 disponible 24/7",
    dificultad: "media",
    caso: "Mujer de 29 años con ideación suicida activa tipo 3 consulta en CESFAM. El médico decide derivar a salud mental y entregar recursos de ayuda en crisis. La paciente pregunta a qué número puede llamar en cualquier momento si las cosas empeoran antes de la cita. El médico debe indicar la línea de crisis disponible 24/7 en Chile clínica correspondiente.",
    opciones: [
      "Indicar la línea *4141, disponible 24/7, y registrar el número en el Plan de Seguridad junto a contactos locales.",
      "Indicar el número de Carabineros 133 como línea de crisis para cualquier emergencia de salud mental clínica nocturna.",
      "Indicar el número de la ambulancia 131 como línea de ayuda para crisis suicida en atención primaria clínica.",
      "Indicar el número del CESFAM durante horario hábil y dejar registro en la ficha para llamar al día siguiente."
    ],
    correcta: 0,
    explicacion: "La línea *4141 está disponible 24/7 y ha generado notificaciones a servicios de salud para continuidad de atención, con coordinación activa con la red de salud mental. Corresponde indicarla y registrarla en el Plan de Seguridad. Carabineros, ambulancia o el CESFAM en horario hábil no cumplen la función de línea de crisis 24/7."
  },
  {
    id: "CLIN-46",
    area: "clinica",
    subtema: "Guía ESTAR de postvención",
    dificultad: "media",
    caso: "Una familia consulta en CESFAM tras la muerte por suicidio de un hijo adolescente. La madre pregunta dónde puede recibir acompañamiento y cómo hablar con sus otros hijos. El médico de familia debe indicar el protocolo nacional de postvención y el material de apoyo disponible en Chile para estos casos clínicos correspondientes al caso en atención primaria pública chilena ambulatoria.",
    opciones: [
      "Indicar el protocolo 24 horas MINSAL/MINEDUC y derivar solo a los hijos al COSAM correspondiente clínico comunal de salud mental.",
      "Indicar el protocolo de vigilancia de riesgos psicosociales y derivar a la madre a medicina preventiva laboral del CESFAM.",
      "Indicar la Guía ESTAR de postvención y entregar acompañamiento a la familia y orientación sobre comunicación responsable clínica.",
      "Indicar el protocolo de comunicación segura en redes sociales y derivar a la familia a la línea *4141."
    ],
    correcta: 2,
    explicacion: "La Guía ESTAR del MINSAL es el protocolo nacional de postvención y acompañamiento tras muertes por suicidio, con herramientas conceptuales y prácticas para una respuesta culturalmente sensible. Corresponde indicarla y entregar acompañamiento a la familia. Los protocolos 24 horas, de vigilancia laboral o de comunicación segura no reemplazan la postvención."
  },
  {
    id: "CLIN-47",
    area: "clinica",
    subtema: "Postvención tras suicidio de un familiar",
    dificultad: "media",
    caso: "Hombre de 50 años consulta en CESFAM un mes después de que su hermano muriera por suicidio. Refiere duelo intenso, culpa y pensamientos de que debió haber hecho algo. No hay ideación suicida actual, pero presenta insomnio y aislamiento. El médico debe decidir si se trata de duelo normal o si requiere postvención estructurada en atención primaria chilena correspondiente al caso.",
    opciones: [
      "Considerar duelo normal y citar en tres meses sin explorar ideación ni derivar a postvención clínica estructurada correspondiente.",
      "Ofrecer postvención estructurada, explorar ideación y derivar a acompañamiento especializado según la Guía ESTAR del MINSAL vigente en el país.",
      "Derivar a urgencia porque el duelo por suicidio de un familiar equivale a riesgo suicida inminente clínicamente documentado.",
      "Indicar solo antidepresivo y citar en un mes, sin explorar ideación ni ofrecer acompañamiento especializado clínico postvención estructurada."
    ],
    correcta: 1,
    explicacion: "La postvención comprende apoyo a personas, familias y comunidades tras una muerte por suicidio, con intervenciones individuales, grupales y comunitarias. Corresponde ofrecer postvención estructurada, explorar ideación y derivar a acompañamiento especializado según la Guía ESTAR. Duelo normal sin evaluación, derivar a urgencia o indicar solo antidepresivo son errores."
  },
  {
    id: "CLIN-48",
    area: "clinica",
    subtema: "Intentos previos, red escasa y comorbilidad descompensada",
    dificultad: "alta",
    caso: "Mujer de 41 años con dos intentos previos, red de apoyo escasa y trastorno de personalidad descompensado. Presenta ideación suicida pasiva sin plan actual y persiste con desesperanza intensa. El residente propone manejo ambulatorio porque no hay plan. La supervisora debe corregir la decisión según los criterios AUGE de hospitalización clínica correspondiente al caso en atención secundaria pública vigente chilena.",
    opciones: [
      "Mantener manejo ambulatorio porque no hay plan activo y la ideación es pasiva según la C-SSRS clínica actual.",
      "Dar alta con Plan de Seguridad porque la paciente colabora y no verbaliza plan suicida en la entrevista.",
      "Derivar a CESFAM con control en una semana porque no hay plan activo ni ideación estructurada actual clínicamente.",
      "Hospitalizar porque hay intentos previos, red de apoyo escasa y comorbilidad psiquiátrica descompensada documentada en el caso clínico."
    ],
    correcta: 3,
    explicacion: "La Guía Clínica AUGE establece criterios de hospitalización: alta letalidad del intento, intentos previos, red de apoyo escasa o nula y enfermedad psiquiátrica comórbida descompensada. El caso cumple tres criterios aunque no haya plan activo. Mantener ambulatorio, dar alta con Plan de Seguridad o derivar a CESFAM omite el estándar mínimo."
  },
  {
    id: "CLIN-49",
    area: "clinica",
    subtema: "Alternativa empírica al contrato de no suicidio",
    dificultad: "media",
    caso: "Mujer de 26 años con ideación suicida tipo 2 y desesperanza. El médico le pide firmar un documento donde promete no intentar suicidarse hasta la próxima cita. La paciente acepta pero expresa dudas. El supervisor debe corregir la conducta y proponer la alternativa con respaldo empírico para el manejo del riesgo clínico correspondiente al caso en consulta ambulatoria pública chilena.",
    opciones: [
      "Rechazar el contrato de no suicidio y usar Plan de Seguridad escrito de Stanley y Brown adaptado al caso.",
      "Aceptar el contrato de no suicidio porque la firma compromete a la paciente y reduce el riesgo a corto plazo.",
      "Sustituir el contrato por una promesa verbal y citar en un mes sin Plan de Seguridad ni seguimiento estructurado.",
      "Aceptar el contrato de no suicidio y complementarlo con una llamada telefónica informal a los dos meses de evolución."
    ],
    correcta: 0,
    explicacion: "Los contratos de no suicidio no funcionan y no tienen respaldo empírico. Corresponde rechazarlos y usar el Plan de Seguridad de Stanley y Brown, documento operativo con seis pasos, escrito en palabras del paciente, con contactos concretos y medios asegurados. Aceptar el contrato, sustituirlo por promesa verbal o complementarlo con llamada informal son errores."
  },
  {
    id: "CLIN-50",
    area: "clinica",
    subtema: "Postvención escolar: protocolo 24 horas",
    dificultad: "alta",
    caso: "Un liceo de una comuna rural enfrenta la muerte por suicidio de un estudiante de 15 años. El equipo directivo pregunta qué acciones debe implementar en las primeras 24 horas y cómo prevenir el contagio en el curso y en la comunidad escolar. El orientador debe indicar el protocolo de postvención y las acciones prioritarias clínicas correspondientes al caso escolar.",
    opciones: [
      "Aplicar el protocolo 24 horas MINSAL/MINEDUC, activar apoyos territoriales y manejo comunicacional seguro en la comunidad escolar completa del liceo.",
      "Realizar una asamblea general con todos los estudiantes para hablar del caso y responder preguntas abiertamente clínicas sin protocolo.",
      "Activar el protocolo 24 horas MINSAL/MINEDUC, con postvención escolar, comunicación responsable y contención del contagio clínico en el curso.",
      "Derivar solo al curso afectado a COSAM y evitar cualquier comunicación institucional sobre el suicidio del estudiante fallecido recientemente."
    ],
    correcta: 2,
    explicacion: "El protocolo 24 horas MINSAL/MINEDUC exige derivación prioritaria, activación de apoyos territoriales, postvención escolar y manejo comunicacional seguro. La asamblea general, la derivación solo al curso o evitar la comunicación institucional no contienen el contagio y pueden aumentarlo. Corresponde activar el protocolo completo con postvención escolar."
  }
];