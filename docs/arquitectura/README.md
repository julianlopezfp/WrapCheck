# WC-03 · Procesamiento local

Decisión del 28 de diciembre de 2026. Para el MVP se propone PDF.js para representar las páginas y ZXing-WASM en modo lector para reconocer EAN-13. El cálculo manual será independiente de ambos. La prueba técnica se ejecutó en Node, queda pendiente validar la integración en navegador.

## Comparativa

| Biblioteca y versión ensayada | Licencia declarada | Paquete npm comprimido, bytes | Componentes de referencia sin comprimir, bytes |
|---|---|---:|---|
| [PDF.js](https://github.com/mozilla/pdf.js) pdfjs-dist 6.5.438 | Apache-2.0 | 9 144 013 | pdf.min.mjs y pdf.worker.min.mjs suman 1 746 199 |
| [MuPDF](https://mupdf.readthedocs.io/en/latest/license.html) 1.28.6 | AGPL-3.0-or-later | 8 436 228 | mupdf-wasm.wasm ocupa 10 416 688 |
| [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.9 | MIT para el envoltorio, [ZXing-C++](https://github.com/zxing-cpp/zxing-cpp) Apache-2.0 | 1 596 273 | zxing_reader.wasm ocupa 958 792 |
| [@zxing/library](https://github.com/zxing-js/library) 0.23.0 | Apache-2.0 | 1 802 262 | umd/index.min.js ocupa 362 150 |

Los tamaños se midieron en los archivos de distribución y los paquetes del registro npm. Los componentes ilustran el coste de cada opción y excluyen recursos auxiliares. Medir la transferencia real en la compilación final. Preferimos PDF.js por su núcleo más ligero y para evitar incorporar AGPL al proyecto MIT. Mantener licencias, atribuciones y avisos aplicables de las dependencias en la distribución. MuPDF se usa solo para comparar, sin distribuir su binario.

## Ensayo reproducible

Desde la raíz, en PowerShell con Node 24.22.3 y pnpm 11.25.0, usar una carpeta de ensayo vacía e ignorada por Git. La instalación de herramientas requiere conexión.

~~~powershell
New-Item -ItemType Directory local/prueba03 -Force
Copy-Item docs/arquitectura/ensayo.mjs local/prueba03/
Push-Location local/prueba03
'{}' | Set-Content package.json
pnpm add --ignore-scripts pdfjs-dist@6.5.438 mupdf@1.28.6 zxing-wasm@3.1.9 @zxing/library@0.23.0 @napi-rs/canvas@1.2.1
node ensayo.mjs
Pop-Location
~~~

El [ensayo](ensayo.mjs) renderiza las [muestras WC-02](../datos/README.md) a 300 ppp con ambos motores. Sobre la misma información de luminancia de cada página, entrega RGBA al lector WASM y gris al lector JS. Ambas representaciones PDF produjeron las mismas lecturas por biblioteca.

| Documento y página | Esperado | WASM con búsqueda y giro | EAN13Reader JS directo |
|---|---|---|---|
| etiquetas 1 | A | A | A |
| etiquetas 2 | B | B | Sin lectura |
| seleccion 1 | A y B | A y B | A |
| seleccion 2 | A | A | Sin lectura |
| seleccion 3 | Ninguno | Ninguno | Ninguno |

A = 2000000000015 y B = 2000000000022. El lector WASM resolvió 5 de 5 apariciones sin falsos positivos en estas muestras. El lector JS resolvió 2 de 5 en una llamada por página, sin recortes, búsqueda múltiple ni giro adicional. Es una comparación de configuraciones para el MVP. No mide la precisión máxima de cada biblioteca ni acredita que los extremos detectados cumplan la tolerancia de medida. La búsqueda múltiple y el giro integrados justifican probar primero WASM.

## Del archivo al diagnóstico

1. Leer el archivo elegido como bytes en memoria. Pasar los datos al trabajador de PDF.js. No abrir el PDF en un visor que ejecute acciones del archivo. Representar solo la página elegida. Rechazar archivos dañados o protegidos y conservar la calculadora manual.
2. Separar vista, análisis y medida. El zoom y la densidad de pantalla solo afectan a la vista. Para análisis partir de 300 ppp, limitar la superficie a 12 millones de píxeles por imagen como presupuesto inicial y ofrecer recorte si faltan detalles. Un búfer RGBA de ese tamaño ocupa 48 MB, sin contar copias. Probar este límite en móvil en WC-11.
3. Convertir ambos puntos de guarda al espacio de la página mediante la transformación inversa del viewport usado, compensando origen del recorte, giro, escalado del lienzo y desplazamiento. Si la distancia en unidades PDF originales es L, el ancho en mm es L × UserUnit × 25,4 / 72. UserUnit vale 1 por defecto. Aplicarlo solo una vez. Con una distancia ya convertida en puntos físicos, omitir UserUnit.
4. Multiplicar por la escala de impresión o calibrar por proporción entre una distancia conocida final y su medida en el documento. Son vías excluyentes. Una línea nominal de 50 mm que mide 45 mm lleva W de 30 a 27 mm. Verificar ±0,2 mm con WC-02, también al cambiar zoom o girar la página. La tolerancia de prueba no altera el umbral angular.
5. Ejecutar el lector en un trabajador con el módulo WASM local. Ofrecer candidatos por ubicación, incluso si repiten dígitos. El contorno es una pista. Ajustar los extremos al primer y último borde oscuro sobre varias líneas perpendiculares a las barras, excluyendo márgenes y cifras. Pedir revisión manual ante desacuerdo. Confirmar escala, eje y diámetro antes de aplicar el [criterio](../criterio.md).
6. Para la simulación, conservar el recorte plano con zonas mudas. Con radio R = D/2, proyectar la distancia circunferencial s desde el centro mediante x = R × sen(s/R). Ocultar la cara posterior cuando el valor absoluto de s/R supera π/2. La coordenada axial se conserva. Girar el diseño antes de proyectar para comparar orientaciones. Leer el plano y ambas proyecciones con la misma configuración. Mostrar por separado el perfil de intensidad, los dígitos recuperados y el ángulo. En modo manual identificar el ejemplo sintético.

## Privacidad y prueba sin conexión

- Servir desde el mismo origen el código, trabajadores, WASM, fuentes, mapas de caracteres, recursos PDF y ejemplos. Configurar explícitamente la ubicación del WASM. Cargar los recursos de análisis en segundo plano e indicar cuándo están disponibles. El modo manual funciona sin esperar a los lectores.
- No enviar archivos, imágenes, códigos ni medidas a servidores. No guardar datos de usuario en registros, almacenamiento del navegador ni cachés de aplicación. Sin telemetría ni CDN. Los enlaces documentales solo se abren por decisión del usuario.
- Al cambiar de página, cancelar el análisis anterior y descartar resultados tardíos mediante un identificador de operación. Al cerrar o sustituir el archivo, destruir la tarea PDF, terminar los trabajadores correspondientes, revocar URL temporales y soltar referencias a lienzos y búferes.
- En WC-11 abrir la aplicación, esperar a que complete la carga, desconectar la red antes de elegir el primer PDF y recorrer WC-02, incluida la simulación. Inspeccionar tráfico y almacenamiento, cambiar rápidamente entre documentos y verificar que la página vacía no hereda resultados. El alcance es la sesión ya cargada. El arranque en frío sin conexión queda fuera del MVP.
