# MVP 0.1

## Hipótesis y alcance

Una persona que diseña etiquetas puede decidir si necesita girar el EAN-13 antes de enviar el arte a imprenta. La [conversación en LinkedIn](https://www.linkedin.com/posts/stephaniebuttery_fmcg-drinks-packaging-activity-7500877747003523072-kcS5) motivó la pregunta. Falta validar la frecuencia del problema y si el usuario dispone de ambas medidas.

Una pantalla en español, cálculo local en el navegador, sin cuentas, servidores de aplicación, telemetría ni API externas. Ejemplos integrados. El MVP incluye entrada manual, importación de PDF, detección automática de EAN-13 y simulación de escáner. Se aplazan otros tipos de código y la validación completa de tamaños. No se ha elegido framework.

## Contrato de entrada y resultado · WC-01

Las tres vías aplican el mismo [criterio de curvatura](criterio.md) al mismo EAN-13. El diámetro exterior D se introduce a mano en mm. La orientación siempre describe las barras respecto al eje del envase una vez aplicada la etiqueta.

| Vía | Cómo obtener el ancho final W | Qué debe confirmar la persona |
|---|---|---|
| Manual | Introducir en mm el ancho entre los bordes exteriores de las guardas, sin márgenes. | Medidas finales y orientación. Con solo medidas, la simulación usa un ejemplo identificado. |
| PDF con medición manual | Seleccionar página y marcar los bordes exteriores perpendicularmente a las barras. | Escala de impresión o calibración con una longitud final conocida, puntos y orientación. |
| PDF con detección | Elegir un candidato y revisar las guardas y la dirección propuestas. | Mismas comprobaciones que en PDF manual. Corregir los extremos si hace falta. Detectar las barras en la página no determina cómo se pegará la etiqueta. |

Aplicar la escala una sola vez. Si una calibración ya representa el tamaño final, no volver a multiplicar por el porcentaje de impresión. El zoom de pantalla no cambia W. Una etiqueta de 30 mm al 90 % da 27 mm. Para D = 40 mm y barras paralelas, las tres vías deben dar 38,67° si el ancho final es 27 mm.

Sin escala confirmada en PDF, selección inequívoca, diámetro válido u orientación conocida, retirar el resultado y pedir el dato pendiente. Al cambiar de archivo o página, descartar la selección anterior. Si falla la detección, permitir marcar las guardas. Si el PDF no se abre, conservar la vía manual.

Con medidas válidas, mostrar el origen de W, medidas finales, orientación y acción. Para barras paralelas distinguir por debajo, en el límite y por encima de 30°. Para barras perpendiculares indicar que el criterio angular no se aplica al ancho. En geometrías no admitidas, como un cono o un código oblicuo, explicar la limitación sin emitir un diagnóstico. Una lectura digital o su ausencia nunca modifica la clasificación geométrica.

## Cinco etapas dentro de la versión 0.1

1. **Cálculo y pruebas.** Separar la función geométrica de la interfaz. Admitir coma y punto decimal. Pedir corrección ante campos vacíos, valores no finitos o no positivos. En barras paralelas rechazar W ≥ πD por ocupar una vuelta completa o más. Retirar el resultado anterior al detectar errores.
2. **Pantalla.** Mostrar cómo medir con un dibujo de las guardas. Pedir D, W y orientación respecto al eje. Ofrecer los dos primeros ejemplos de la tabla. Seguir el [diseño aprobado en WC-04](diseno/README.md). Mostrar el diagnóstico angular y la lectura digital por separado encima de dos envases con giro sincronizado. Identificar la orientación seleccionada y permitir volver al frente. Cambiar el punto de vista conserva medidas y diagnóstico. Para WC-07 queda pendiente señalar el arco desde el centro al extremo en vista superior. Mostrar resultado, acción, enlace a GS1 y límites junto al cálculo. Si redondear oculta la diferencia con 30°, mostrar más cifras y la desigualdad.
3. **PDF local.** Abrir la etiqueta, elegir página y previsualizarla. Convertir las coordenadas del documento a mm respetando unidades, recorte y rotación. Confirmar escala de impresión o calibrar con una distancia conocida. Permitir marcar manualmente los dos extremos de W. Mantener el diámetro como dato manual.
4. **Detección automática.** Localizar los EAN-13 de la página elegida, mostrar los candidatos y proponer los bordes exteriores de las guardas y la dirección de las barras. Permitir seleccionar y ajustar la medición. La persona confirma cómo se coloca la etiqueta respecto al eje del envase. No inferir ese eje del borde de la página. Si falla la detección, ofrecer la medición manual.
5. **Simulación de escáner.** Proyectar el código sobre un cilindro visto de frente y trazar una línea de lectura perpendicular a las barras. Mostrar el perfil claro/oscuro e intentar decodificar la imagen plana y la proyectada para ambas orientaciones. Comparar los dígitos con la referencia cuando esté disponible. Incluir un EAN-13 de ejemplo para la entrada manual, identificado como tal. Si solo se conocen medidas, no atribuir al diseño real el resultado del ejemplo.

La simulación supone una vista frontal centrada, proyección ortográfica e iluminación uniforme. Mostrar el resultado digital separado del criterio GS1. Una lectura simulada puede tener éxito aunque se excedan los 30°. No estima probabilidades de lectura física ni reproduce las ópticas de un dispositivo concreto.

## Revisión final
Probar móvil, teclado, contraste y estados sin depender del color. Comprobar que cambiar de orientación conserva medidas y que la página funciona sin peticiones externas una vez cargada. Pedir a una persona de diseño que señale los extremos de W y explique qué haría con el primer ejemplo. Si incluye márgenes o interpreta el resultado como garantía, revisar la pantalla.

## Casos de aceptación

| W mm | D mm | Barras respecto al eje | Resultado esperado |
|---|---|---|---|
| 30 | 40 | Paralelas | 42,97°, girar 90° |
| 30 | 60 | Paralelas | 28,65°, cumple el criterio angular |
| 30 | 57,29 | Paralelas | 30,00303°, superior por muy poco, girar |
| 30 | 57,3 | Paralelas | 29,99779°, inferior por muy poco |
| 10π | 60 | Paralelas | 30° exactos, caso de prueba interno, recomendar giro |
| 30 | 40 | Perpendiculares | Escalera, sin cálculo angular |
| 30 | 0 | Cualquiera | Error de diámetro |

## Pruebas del flujo con archivos y simulación

- Abrir un PDF de dos páginas con una etiqueta de referencia de W = 30 mm. A escala 1:1, medir 30 mm con tolerancia de ±0,2 mm en el archivo de prueba, incluso con zoom o página girada. Al indicar impresión al 90 %, obtener 27 mm. La tolerancia es un objetivo interno para la prueba.
- Detectar un EAN-13 vectorial y otro en imagen de buena resolución, uno por orientación. Con dos códigos en una página, poder elegir entre ambos. Con una página vacía, borrar la selección previa. Un PDF dañado o protegido debe dejar disponible la entrada manual.
- Comprobar que la vista plana del ejemplo devuelve los dígitos esperados. Con barras paralelas y W fija, la compresión visual de los extremos debe aumentar al reducir D de 60 a 40 mm. Si el lector falla, mostrar «Sin lectura simulada» y conservar el diagnóstico angular.
- Repetir el flujo sin conexión tras cargar la aplicación. Incluir las dependencias localmente y liberar el documento al cerrarlo. Verificar que ningún archivo ni dato sale del navegador.

## Alternativas y decisión

Según la revisión pública inicial, [LabelSize](https://labelsize.com/barcode-size-calculator/) aborda tamaños, márgenes y resolución. En la calculadora revisada no se identificó un campo de diámetro para esta prueba. [Barcodes.dev](https://www.barcodes.dev/degradation-test) simula degradación y curvatura con radio en píxeles. [Esko](https://www.esko.com/en/blog/20-ways-to-eliminate-prepress-errors) describe inspección profesional de preimpresión y superficies curvas.

La apuesta a probar es que basten dos medidas físicas y la orientación para explicar una decisión concreta con una referencia verificable. No se probaron suites comerciales ni se ha demostrado exclusividad o demanda.
