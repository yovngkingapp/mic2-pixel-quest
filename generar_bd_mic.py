import os
import json
import glob
import time
import urllib.request
import urllib.error

# ==========================================
# PEGA AQUÍ TU API KEY DE NVIDIA NIM (empieza con nvapi-...)
# ==========================================
NVIDIA_API_KEY = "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"

API_URL = "https://integrate.api.nvidia.com/v1/chat/completions"
MODELO = "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning"

CARPETA_FUENTES = r"C:\Users\jorge\Proyectos\mic2"
CARPETA_SALIDA = r"C:\Users\jorge\Proyectos\Mic-Game\data"
RUTA_UNIFICADOR = r"C:\Users\jorge\Proyectos\Mic-Game\casos.js"

AREAS = [
    {
        "id": "clinico",
        "prefijo": "CLI",
        "var_name": "CASOS_CLINICO",
        "archivo": "casos_clinico.js",
        "nombre": "Psicología Clínica",
        "keywords": ["clinic", "clínic", "dsm", "psicopatolog", "terap", "infanto", "diagnost", "diagnóst"],
        "foco": "Psicopatología, diagnóstico diferencial (DSM-5-TR), formulación clínica individual/familiar/infanto-juvenil, alianza terapéutica, evaluación de riesgo vital y psicoterapia."
    },
    {
        "id": "comunitaria",
        "prefijo": "COM",
        "var_name": "CASOS_COMUNITARIA",
        "archivo": "casos_comunitaria.js",
        "nombre": "Psicología Comunitaria",
        "keywords": ["comunitar", "territor", "participac", "redes", "psicosocial", "intervencion_comunitaria"],
        "foco": "Territorio, tejido social, participación comunitaria, sentido de comunidad, redes intersectoriales, empoderamiento, determinantes sociales y prevención colectiva (sin psicologizar problemas estructurales)."
    },
    {
        "id": "educacional",
        "prefijo": "EDU",
        "var_name": "CASOS_EDUCACIONAL",
        "archivo": "casos_educacional.js",
        "nombre": "Psicología Educacional",
        "keywords": ["educac", "escuela", "escolar", "convivencia", "dua", "pie", "tea", "aprendizaje", "docente", "arancibia"],
        "foco": "Cultura escolar, convivencia, inclusión educativa, trayectorias escolares, DUA, articulación con docentes/equipos directivos/apoderados y normativa educacional (sin convertir la escuela en un box clínico)."
    },
    {
        "id": "laboral",
        "prefijo": "LAB",
        "var_name": "CASOS_LABORAL",
        "archivo": "casos_laboral.js",
        "nombre": "Psicología Laboral / Organizacional",
        "keywords": ["laboral", "organizac", "trabajo", "karin", "suseso", "istas", "clima", "liderazgo", "seleccion", "selección"],
        "foco": "Organización del trabajo, riesgos psicosociales, clima y cultura organizacional, liderazgo, salud ocupacional, gestión del cambio y normativa laboral (Ley Karin, SUSESO/ISTAS21, sin reducir conflictos estructurales a rasgos individuales)."
    }
]


def leer_material_por_area(keywords, max_chars=35000):
    """Extrae los fragmentos más relevantes de mic2 sin saturar la ventana de razonamiento del modelo 30B."""
    archivos = []
    for ext in ("**/*.md", "**/*.txt"):
        archivos.extend(glob.glob(os.path.join(CARPETA_FUENTES, ext), recursive=True))

    archivos = sorted(set(archivos))
    relevantes = [r for r in archivos if any(k in r.lower() for k in keywords)]
    if not relevantes:
        relevantes = archivos

    # Priorizar archivos que parezcan guías/compilados principales
    relevantes.sort(key=lambda x: (0 if "mic" in x.lower() or "guia" in x.lower() or "caso" in x.lower() else 1, x))

    contenido = []
    total_actual = 0
    for ruta in relevantes:
        try:
            with open(ruta, "r", encoding="utf-8", errors="ignore") as f:
                texto = f.read().strip()
                if not texto:
                    continue
                nombre_rel = os.path.relpath(ruta, CARPETA_FUENTES)
                bloque = f"\n=== FUENTE: {nombre_rel} ===\n{texto}"
                if total_actual + len(bloque) > max_chars:
                    restante = max_chars - total_actual
                    if restante > 1000:
                        contenido.append(bloque[:restante])
                    break
                contenido.append(bloque)
                total_actual += len(bloque)
        except Exception:
            pass

    print(f"📚 Material cargado para el área: {len(contenido)} archivos ({total_actual} caracteres)")
    return "\n".join(contenido)


def llamar_nemotron(prompt_sistema, prompt_usuario):
    headers = {
        "Authorization": f"Bearer {NVIDIA_API_KEY.strip()}",
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
    payload = {
        "model": MODELO,
        "temperature": 0.4,
        "top_p": 0.9,
        "max_tokens": 16384,
        "messages": [
            {"role": "system", "content": prompt_sistema},
            {"role": "user", "content": prompt_usuario}
        ]
    }
    req = urllib.request.Request(
        API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers=headers,
        method="POST"
    )
    try:
        with urllib.request.urlopen(req, timeout=240) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            msg = data["choices"][0]["message"]
            # Algunos modelos reasoning devuelven content o reasoning_content
            return msg.get("content") or ""
    except urllib.error.HTTPError as e:
        detalle = e.read().decode("utf-8", errors="ignore")
        raise RuntimeError(f"HTTP {e.code}: {detalle}")


def limpiar_y_parsear_json(texto_crudo):
    texto = texto_crudo.strip()
    if "</think>" in texto:
        texto = texto.split("</think>", 1)[1].strip()
    if "```json" in texto:
        texto = texto.split("```json", 1)[1].split("```", 1)[0]
    elif "```" in texto:
        texto = texto.split("```", 1)[1].split("```", 1)[0]
    texto = texto.strip()
    inicio = texto.find("[")
    fin = texto.rfind("]") + 1
    if inicio != -1 and fin > inicio:
        texto = texto[inicio:fin]
    return json.loads(texto)


def validar_caso(caso):
    if not isinstance(caso, dict):
        return False
    opciones = caso.get("opciones")
    correcta = caso.get("correcta")
    errores = caso.get("analisisErrores")
    if not isinstance(opciones, dict) or set(opciones.keys()) != {"A", "B", "C", "D"}:
        return False
    if correcta not in {"A", "B", "C", "D"}:
        return False
    if not caso.get("escenario") or not caso.get("pregunta") or not caso.get("explicacionAcierto"):
        return False
    if not isinstance(errores, dict):
        errores = {}
        caso["analisisErrores"] = errores
    for letra in ["A", "B", "C", "D"]:
        if letra != correcta and not errores.get(letra):
            errores[letra] = "Alternativa incorrecta: no responde al criterio técnico principal del caso."
    return True


def guardar_archivo_area(area, casos_area):
    ruta_js = os.path.join(CARPETA_SALIDA, area["archivo"])
    with open(ruta_js, "w", encoding="utf-8") as f:
        f.write(f"// Base de datos generada con Nemotron ({MODELO}) desde mic2 - {area['nombre']}\n")
        f.write(f"const {area['var_name']} = ")
        f.write(json.dumps(casos_area, ensure_ascii=False, indent=2))
        f.write(";\n")
    return ruta_js


def generar_lote(area, material_area, inicio_num, fin_num, titulos_previos):
    cantidad = fin_num - inicio_num + 1
    prompt_sistema = (
        "Eres un especialista en psicometría y diseño de casos para el Módulo Integración de Competencias II (MIC II) en Chile. "
        "Responde ÚNICAMENTE con un arreglo JSON válido. No incluyas explicaciones ni texto fuera del arreglo JSON."
    )
    lista_evitar = ", ".join(titulos_previos[-25:]) if titulos_previos else "Ninguno aún"

    prompt_usuario = f"""
Genera exactamente {cantidad} casos originales (del {area['prefijo']}-{inicio_num:03d} al {area['prefijo']}-{fin_num:03d}) para **{area['nombre']}** (`profesorId`: "{area['id']}") basándote en el material adjunto.

ENFOQUE EXCLUSIVO:
{area['foco']}

REGLAS:
1. Varía ciclo vital, género/diversidades, territorio (urbano/rural), nivel socioeconómico y complejidad institucional para que ningún caso se parezca a otro.
2. No repitas estos títulos: [{lista_evitar}]
3. Equilibra dificultades ("Básico", "Intermedio", "Avanzado") y letras correctas ("A", "B", "C", "D").
4. Indica en `fuenteReferencia` el documento o autor real del material. Prohibido decir "caso ficticio".

FORMATO JSON EXACTO:
[
  {{
    "id": "{area['prefijo']}-{inicio_num:03d}",
    "profesorId": "{area['id']}",
    "dificultad": "Intermedio",
    "tema": "Eje temático",
    "perfilContextual": "Ej: Adolescente, liceo urbano, baja red de apoyo",
    "fuenteReferencia": "Documento o autor de mic2",
    "titulo": "Título distintivo",
    "escenario": "Viñeta realista de 4 a 6 líneas con contexto y tensión central.",
    "pregunta": "Pregunta directa de decisión profesional.",
    "opciones": {{
      "A": "...",
      "B": "...",
      "C": "...",
      "D": "..."
    }},
    "correcta": "B",
    "explicacionAcierto": "Por qué es correcta según mic2.",
    "analisisErrores": {{
      "A": "Por qué es incorrecta + sesgo del estudiante + criterio correcto.",
      "C": "Por qué es incorrecta + sesgo del estudiante + criterio correcto.",
      "D": "Por qué es incorrecta + sesgo del estudiante + criterio correcto."
    }}
  }}
]

MATERIAL DE REFERENCIA:
{material_area}
"""
    for intento in range(1, 4):
        try:
            print(f"  ⏳ Generando {area['prefijo']}-{inicio_num:03d} a {area['prefijo']}-{fin_num:03d} (intento {intento})...")
            respuesta = llamar_nemotron(prompt_sistema, prompt_usuario)
            if not respuesta.strip():
                print("  ⚠️ El modelo devolvió contenido vacío (posible límite de razonamiento). Reintentando...")
                continue
            casos_raw = limpiar_y_parsear_json(respuesta)
            if isinstance(casos_raw, list):
                validos = [c for c in casos_raw if validar_caso(c)]
                if len(validos) > 0:
                    print(f"  ✅ Lote recibido: {len(validos)} casos válidos.")
                    return validos
                else:
                    print(f"  ⚠️ JSON parseado pero sin casos válidos. Muestra: {respuesta[:250]}")
        except Exception as e:
            print(f"  ❌ Error en intento {intento}: {e}")
            time.sleep(2)
    return []


def main():
    if "PEGA_AQUI" in NVIDIA_API_KEY:
        print("⚠️ Pega tu clave real de NVIDIA NIM (nvapi-...) en NVIDIA_API_KEY.")
        return

    os.makedirs(CARPETA_SALIDA, exist_ok=True)
    print(f"🤖 Iniciando generación con: {MODELO}")
    total_generados = 0

    for area in AREAS:
        print(f"\n🚀 Procesando área: {area['nombre']} (meta: 50 casos)")
        material_area = leer_material_por_area(area["keywords"])
        casos_area = []

        # 10 lotes de 5 casos para garantizar respuestas rápidas y sin cortes en modelo 30B
        for inicio in range(1, 51, 5):
            fin = inicio + 4
            titulos = [c.get("titulo", "") for c in casos_area]
            lote = generar_lote(area, material_area, inicio, fin, titulos)
            for caso in lote:
                idx = len(casos_area) + 1
                caso["id"] = f"{area['prefijo']}-{idx:03d}"
                caso["profesorId"] = area["id"]
                casos_area.append(caso)
            guardar_archivo_area(area, casos_area)
            time.sleep(1)

        ruta_final = guardar_archivo_area(area, casos_area)
        print(f"💾 Completado {ruta_final} con {len(casos_area)} casos.")
        total_generados += len(casos_area)

    with open(RUTA_UNIFICADOR, "w", encoding="utf-8") as f:
        f.write("// Consolidador de los 200 casos de MIC II\n")
        f.write("const CASOS_DB = [\n")
        f.write("  ...(typeof CASOS_CLINICO !== 'undefined' ? CASOS_CLINICO : []),\n")
        f.write("  ...(typeof CASOS_COMUNITARIA !== 'undefined' ? CASOS_COMUNITARIA : []),\n")
        f.write("  ...(typeof CASOS_EDUCACIONAL !== 'undefined' ? CASOS_EDUCACIONAL : []),\n")
        f.write("  ...(typeof CASOS_LABORAL !== 'undefined' ? CASOS_LABORAL : [])\n")
        f.write("];\n")

    print(f"\n🎉 ¡Proceso terminado! Total generado: {total_generados}/200 casos.")


if __name__ == "__main__":
    main()
