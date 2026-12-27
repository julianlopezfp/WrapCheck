# Casos de referencia de WrapCheck

El [CSV](casos.csv) contiene entradas y resultados esperados para [WC-06](../tasks/WC-06.md). Cada fila se puede probar de forma independiente. Leer los campos como texto y conservar los vacíos. G03 prueba la coma decimal y G04 el punto. Solo el adaptador de pruebas sustituirá los símbolos 10*pi y 40*pi por los productos correspondientes con π. La interfaz no admite expresiones.

## Cómo contrastar el resultado

- Para barras paralelas, calcular el ángulo por extremo como la fracción de vuelta que ocupa medio código multiplicada por 360°. La circunferencia mide πD. Comparar según el [criterio angular](../criterio.md) antes de redondear. Admitir 0,000001° de diferencia en la columna numérica, nunca en la clasificación.
- Inferior indica que se satisface la condición angular. Superior exige girar 90°. En el límite exacto no se cumple la desigualdad estricta y recomendamos girar. Escalera no lleva ángulo.
- En E01–E12 empezar con un resultado válido y reemplazar la entrada. Se debe retirar el diagnóstico anterior e identificar el error o limitación. Una vuelta completa o más invalida el ancho circunferencial en paralelo.
- G01 y G02 mantienen el ancho y cambian el envase. G06 gira el código de G01. G07 conserva el envase de G01 e imprime el diseño al 90 %.

## Etiquetas sintéticas

Usar solo para pruebas. A corresponde a 2000000000015 y B a 2000000000022. Las barras ocupan 30 mm de ancho por 20 mm de alto, sin contar márgenes. Medir entre los bordes exteriores de las guardas en dirección perpendicular a las barras. Las páginas miden 140 × 90 mm antes del giro. La línea de 50 mm sirve para calibrar.

| Archivo | Página | Resultado esperado en pantalla |
|---|---|---|
| [etiquetas.pdf](etiquetas.pdf) | 1 | A vectorial con barras verticales. |
| etiquetas.pdf | 2 | B como imagen de 600 ppp girada 90° con barras horizontales. |
| [seleccion.pdf](seleccion.pdf) | 1 | A a la izquierda y B a la derecha, ambos vectoriales. Pedir selección antes de calcular. |
| seleccion.pdf | 2 | A vectorial con giro de página de 90°. Barras horizontales en pantalla. |
| seleccion.pdf | 3 | Página vacía. Cero candidatos y selección anterior descartada. |

## Protocolo para WC-08 a WC-11

1. Confirmar escala y medir manualmente. Repetir con detección y zoom al 50 % y 200 %. A tamaño real esperar 30 mm y al 90 % esperar 27 mm, con tolerancia de ±0,2 mm en estos archivos. Calibrar la línea a 45 mm finales debe dar también 27 mm. No aplicar el factor dos veces.
2. Con D = 40 mm y eje vertical en pantalla, esperar G01 para A en la primera página y G06 para B en la segunda de etiquetas.pdf. Si el eje también gira con la página en seleccion.pdf, A vuelve a ser paralelo. Solicitar siempre confirmación del eje y la escala.
3. En la simulación comparar la lectura plana con los dígitos de referencia y registrar por separado la lectura proyectada. No asumir que superar 30° impide decodificar. Si no se obtiene lectura, mantener el resultado geométrico.
4. Para probar errores de apertura usar una copia local truncada a los primeros 16 bytes o una copia protegida con contraseña de apertura. Mostrar el error y mantener la entrada manual disponible.

## Comprobaciones realizadas en WC-02

Se generaron las barras con ReportLab y se montaron los PDF con PyMuPDF. ZXing-C++ leyó las cinco apariciones esperadas al renderizar a 300 ppp y ninguna en la página vacía. Se revisó visualmente la orientación. Al medir la extensión de tinta en cada región a 20 píxeles/mm con umbral de gris 128, los cuatro códigos vectoriales dieron 30,00 mm y la imagen 29,95 mm. La diferencia de un píxel queda dentro del objetivo de prueba. Estas comprobaciones validan las muestras. La aplicación aún no se ha implementado.
