# WC-04 · Diseño aprobado · 28 de diciembre de 2026

La propuesta A conserva el fondo claro y los controles a la izquierda en escritorio. El diagnóstico angular y la lectura digital ocupan dos tarjetas independientes encima de las latas. La [variante B](B.png) queda disponible para comparar en el prototipo.

![Vista frontal del comparador](frontal.png)

## Recorrido de revisión

Abrir [index.html](index.html) desde una copia local en el navegador. No requiere instalar dependencias.

1. Comparar los ejemplos de 40 y 60 mm para W = 30 mm. Cambiar a barras perpendiculares. El ancho pasa a seguir el eje y el criterio angular deja de aplicarse.
2. Abrir [PDF de prueba](PDF.png), elegir A, ajustar las líneas de guarda y restablecerlas. Confirmar 90 % y barras paralelas para comprobar 27 mm y 38,67° con D = 40 mm.
3. Elegir B y comprobar que la orientación vuelve a quedar pendiente. La ampliación muestra siempre las barras alineadas verticalmente para medirlas.
4. Comprobar que la tarjeta de lectura indica que la simulación sigue pendiente, independientemente del ángulo.

La etiqueta SENDA y los patrones de barras son ilustrativos. La maqueta calcula el ángulo de los ejemplos, recrea la selección de una página de WC-02 y no abre archivos. Quedan fuera de esta revisión la detección real, la calibración libre, el motor definitivo y la simulación. No se envían datos. El enlace normativo abre la web de GS1.

## Giro de las latas

Arrastrar sobre el lienzo o usar el deslizador para girar ambos cilindros alrededor del eje vertical. Los botones avanzan 15°. Con diámetro 40 mm y ancho 30 mm, probar 60° y volver al frente con Centrar. La proyección ortográfica oculta la cara posterior. La altura de las barras se estima en dos tercios del ancho. El giro de cámara no modifica el diagnóstico ni comprueba la lectura.

![Comparación con ambas latas giradas 60°](A.png)

Con el ejemplo de 40 mm, a 60° parte de la secuencia vertical queda detrás del contorno visible. Las barras horizontales siguen visibles con la altura supuesta. Los 42,97° del diagnóstico miden la curvatura por extremo y se mantienen al girar la vista.

## Verificación del prototipo

En Chromium se comprobaron el giro en pasos de 15°, el centrado, los diámetros de 57,29 y 57,30 mm, el cambio de código, la escala al 90 % y el ajuste de una guarda con teclado. Al desplazarla 0,1 mm el ancho final pasó de 27 a 26,91 mm. Al restablecerla se recuperó el diagnóstico de 38,67°. Ambas variantes se comprobaron a 390 px de ancho sin desbordamiento horizontal en el flujo de PDF.

La vista superior del arco queda para WC-07. Las pruebas del motor, la apertura real de archivos, la detección y la lectura simulada se verificarán en sus tareas correspondientes.
