const LIMITE = Math.PI / 6;

function milimetros(valor) {
  if (typeof valor === "string") {
    const texto = valor.trim();
    if (!/^\d+(?:[.,]\d+)?$/.test(texto)) return null;
    valor = Number(texto.replace(",", "."));
  }
  return Number.isFinite(valor) && valor > 0 ? valor : null;
}

function invalido(resultado, mensaje) {
  return { valido: false, resultado, grados: null, mensaje };
}

/** Evalúa únicamente el criterio angular de un EAN-13 sobre un cilindro recto.
 * @param {{ancho_mm?: number|string, diametro_mm?: number|string, barras?: string}} entrada
 */
export function evaluarCurvatura(entrada) {
  const ancho = milimetros(entrada?.ancho_mm);
  const diametro = milimetros(entrada?.diametro_mm);
  const barras = entrada?.barras;

  if (ancho === null) {
    return invalido("error_ancho", "Introduce un ancho positivo en mm entre los bordes exteriores de las guardas.");
  }
  if (diametro === null) {
    return invalido("error_diametro", "Introduce el diámetro exterior del envase en mm, mayor que cero.");
  }
  if (barras == null || (typeof barras === "string" && !barras.trim())) {
    return invalido("falta_orientacion", "Indica cómo quedarán las barras respecto al eje del envase.");
  }
  if (barras !== "paralelas" && barras !== "perpendiculares") {
    return invalido("fuera_de_alcance", "Solo se admiten barras paralelas o perpendiculares al eje.");
  }

  const medidas = { ancho_mm: ancho, diametro_mm: diametro, barras };
  if (barras === "perpendiculares") {
    return {
      valido: true, medidas, resultado: "escalera", grados: null,
      mensaje: "El ancho sigue el eje. El criterio angular no se aplica al ancho. Comprueba el espacio y los márgenes.",
    };
  }

  if (ancho >= Math.PI * diametro) {
    return invalido("vuelta_completa", "El ancho ocupa una vuelta completa o más. Revisa las medidas y la orientación.");
  }

  // Medio arco dividido por el radio. Clasificar antes de convertir a grados.
  const radianes = ancho / diametro;
  if (radianes === 0) {
    return invalido("fuera_de_alcance", "La proporción es demasiado pequeña para calcularla. Revisa las unidades.");
  }
  const base = { valido: true, medidas };
  if (radianes === LIMITE) {
    return {
      ...base, resultado: "limite", grados: 30,
      mensaje: "En el límite de 30°. El criterio exige menos de 30°. Se recomienda girar el código 90°.",
    };
  }

  const grados = radianes * (180 / Math.PI);
  if (radianes > LIMITE) {
    return {
      ...base, resultado: "superior", grados,
      mensaje: "El ángulo por extremo supera los 30°. Gira el código 90° para que las barras queden perpendiculares al eje.",
    };
  }
  return {
    ...base, resultado: "inferior", grados,
    mensaje: "El ángulo por extremo es inferior a 30°. Se cumple el criterio angular. Comprueba también el tamaño y los márgenes.",
  };
}
