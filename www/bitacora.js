// www/bitacora.js
const STORAGE_KEY = 'mic2_bitacora_errores_v1';

export function obtenerErrores() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

/**
 * Llama a esta función en app.js cada vez que el jugador falle una pregunta o se acabe el tiempo.
 * @param {Object} params
 * @param {string} params.id - Ej: 'LAB-Q04' o 'CASO-012'
 * @param {string} params.area - 'Clínica' | 'Comunitaria' | 'Educacional' | 'Laboral'
 * @param {string} params.titulo - Título o subtema de la pregunta
 * @param {string} params.contenido - Escenario + enunciado de la pregunta
 * @param {string|null} params.opcionMarcadaLetra - 'A', 'B', 'C', 'D' o null si fue por tiempo
 * @param {string|null} params.opcionMarcadaTexto - Texto de la opción elegida o null
 * @param {boolean} params.porTiempo - true si el reloj llegó a 0
 * @param {string} params.opcionCorrectaLetra - 'A', 'B', 'C', 'D'
 * @param {string} params.opcionCorrectaTexto - Texto de la respuesta correcta
 * @param {string} params.justificacion - Explicación completa
 */
export function registrarError({
  id,
  area,
  titulo,
  contenido,
  opcionMarcadaLetra,
  opcionMarcadaTexto,
  porTiempo = false,
  opcionCorrectaLetra,
  opcionCorrectaTexto,
  justificacion
}) {
  const lista = obtenerErrores();
  const marcadaFormateada = porTiempo
    ? 'Tiempo agotado (error por límite de tiempo)'
    : `${opcionMarcadaLetra}) ${opcionMarcadaTexto}`;

  lista.unshift({
    uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    fecha: new Date().toLocaleString('es-CL', { dateStyle: 'short', timeStyle: 'short' }),
    id,
    area,
    titulo,
    contenido,
    marcada: marcadaFormateada,
    porTiempo,
    correcta: `${opcionCorrectaLetra}) ${opcionCorrectaTexto}`,
    justificacion
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

export function borrarTodosLosErrores() {
  localStorage.removeItem(STORAGE_KEY);
}

export async function exportarBitacoraPDF(filtroArea = 'Todas') {
  const todos = obtenerErrores();
  const errores = filtroArea === 'Todas'
    ? todos
    : todos.filter((e) => e.area.toLowerCase() === filtroArea.toLowerCase());

  if (!errores.length) {
    alert('No hay errores registrados para exportar en esta categoría.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margen = 15;
  const anchoUtil = 210 - margen * 2;
  let y = 18;

  // Encabezado del documento
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('MIC-II • Bitácora de Diagnóstico y Repaso de Errores', margen, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(90);
  doc.text(`Filtro: ${filtroArea} | Total de registros: ${errores.length} | Generado: ${new Date().toLocaleString('es-CL')}`, margen, y);
  y += 8;

  errores.forEach((item, index) => {
    // Salto de página preventivo
    if (y > 250) {
      doc.addPage();
      y = 18;
    }

    // Caja separadora superior
    doc.setDrawColor(180);
    doc.line(margen, y, 210 - margen, y);
    y += 5;

    // 1. Título
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(20, 20, 20);
    const lineasTitulo = doc.splitTextToSize(`${index + 1}. [${item.area.toUpperCase()} • ${item.id}] ${item.titulo} (${item.fecha})`, anchoUtil);
    doc.text(lineasTitulo, margen, y);
    y += lineasTitulo.length * 5 + 2;

    // 2. Contenido
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(40, 40, 40);
    const lineasContenido = doc.splitTextToSize(`Contenido: ${item.contenido}`, anchoUtil);
    doc.text(lineasContenido, margen, y);
    y += lineasContenido.length * 4.5 + 2;

    // 3. Marcada
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(185, 28, 28);
    const lineasMarcada = doc.splitTextToSize(`Marcada: ${item.marcada}`, anchoUtil);
    doc.text(lineasMarcada, margen, y);
    y += lineasMarcada.length * 4.5 + 1.5;

    // 4. Correcta
    doc.setTextColor(21, 128, 61);
    const lineasCorrecta = doc.splitTextToSize(`Correcta: ${item.correcta}`, anchoUtil);
    doc.text(lineasCorrecta, margen, y);
    y += lineasCorrecta.length * 4.5 + 1.5;

    // 5. Justificación
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    const lineasJust = doc.splitTextToSize(`Justificación: ${item.justificacion}`, anchoUtil);
    doc.text(lineasJust, margen, y);
    y += lineasJust.length * 4.5 + 5;
  });

  const nombreArchivo = `Bitacora_MIC2_${filtroArea}_${new Date().toISOString().slice(0, 10)}.pdf`;

  // Si corre dentro de Capacitor (APK Android), guarda y abre diálogo nativo para guardar/compartir
  if (window.Capacitor && window.Capacitor.isNativePlatform()) {
    const { Filesystem, Share } = window.Capacitor.Plugins;
    const base64Data = doc.output('datauristring').split(',')[1];
    const guardado = await Filesystem.writeFile({
      path: nombreArchivo,
      data: base64Data,
      directory: 'CACHE'
    });
    await Share.share({
      title: 'Bitácora de Errores MIC-II',
      text: 'Registro de errores para repaso MIC-II',
      url: guardado.uri,
      dialogTitle: 'Guardar o compartir PDF'
    });
  } else {
    // Fallback si lo pruebas en navegador de PC
    doc.save(nombreArchivo);
  }
}
