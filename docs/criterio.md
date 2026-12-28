# Criterio de curvatura

## Qué medir

- D es el diámetro exterior en la zona del código, en mm. Si solo tienes una cinta, mide la vuelta completa y divide por π.
- W es la distancia sobre la etiqueta plana, perpendicular a las barras, desde el borde exterior de la primera barra de guarda hasta el borde exterior de la última. Las guardas son los patrones que delimitan el código. Incluye barras y espacios interiores. Excluye los márgenes blancos de seguridad, llamados zonas mudas, que deben conservarse al imprimir. Sobre el envase usa cinta flexible siguiendo el arco. Una regla recta entre extremos subestima la distancia.
- Usa medidas finales, sin estiramiento. Solo se admiten cilindros de sección circular constante y dos orientaciones exactas. Quedan fuera conos, relieves, pliegues y códigos oblicuos.

## Regla y deducción

La [edición oficial de GS1 General Specifications](https://ref.gs1.org/standards/genspecs/#page=461) consultada indica versión 26.0, ratificada en enero de 2026. Sección 6.2.3.2, pp. 460–462, figuras 6-2 y 6-3. Revisar la versión antes de cada entrega porque el enlace apunta a la edición vigente.

En **picket fence** las barras son paralelas al eje del envase. Vista desde arriba, una tangente es la recta que toca el círculo en un punto. Al recorrer media anchura del código, la tangente gira el mismo ángulo que el radio. El arco mide W/2 y el radio D/2. De ahí se deduce el ángulo por extremo.

    θ = (W/2) / (D/2) = W/D radianes
    θ en grados = (W/D) × 180/π
    θ < 30° equivale a D > 6W/π

Comparar antes de redondear. Por debajo de 30° se satisface el criterio angular. Por encima, GS1 exige orientar las barras perpendicularmente al eje. En 30° exactos falla la desigualdad estricta, aunque la frase que exige girar dice «más de 30°». Mostrar «En el límite, no cumple < 30°» y recomendar el giro por prudencia.

En **ladder** o escalera las barras son perpendiculares al eje. GS1 prefiere esta orientación en superficies curvas. El ancho discurre a lo largo del eje. Mostrar «El ancho no rodea el cilindro» y omitir el cálculo W/D. Quedan por revisar altura de barras, espacio y dirección de impresión con la imprenta (§6.2.3.1).

## Contraste con las tablas

La [página 462](https://ref.gs1.org/standards/genspecs/#page=462) relaciona diámetro y dimensión X, el ancho de un módulo básico. La tabla 6-1 marca 40 mm con asterisco para EAN-13, lo que exige girar. Para 60 mm indica X máxima de 0,330 mm. Con 95 módulos nominales sin zonas mudas, W = 31,35 mm y θ = 29,937°. La tabla 6-2 da 55 mm como diámetro mínimo para X = 0,300 mm.

Los umbrales geométricos continuos no sustituyen los valores tabulados. Con W = 30 mm el diámetro debe superar 57,29578 mm aproximadamente para el ángulo. Evitar recomendar 57,30 mm como medida de producción porque apenas deja margen. No deducir la X real de una impresión ni aconsejar reducir el código sin revisar §5.12 según el entorno de lectura. El MVP enlazará las tablas sin interpolarlas ni afirmar conformidad dimensional.

## Comprobación de la frontera · WC-01

Para entradas positivas válidas, comparar W/D en radianes con π/6 antes de convertir a grados. Reservar la conversión para mostrar el resultado. En la prueba interna W = 10π y D = 60, el cociente coincide con π/6 en doble precisión, pero al convertirlo a grados puede aparecer 29,999999999999996. Comparar ese valor con 30 produciría una aprobación errónea. La igualdad aquí es la del modelo numérico. No se asigna una tolerancia física a GS1.

Con W = 30 mm, los diámetros 57,29 y 57,30 mm producen respectivamente 30,00303° y 29,99779°. Ambos se verían como 30,00° con dos decimales. Mostrar la desigualdad y más cifras. Si la precisión de las medidas puede cambiar el resultado, recomendar comprobarlas antes de imprimir. Los ±0,2 mm del ensayo de PDF son un objetivo de prueba del software.

## Contrato del motor · WC-05

[Evaluar la curvatura](../src/curvatura.mjs) mediante `evaluarCurvatura({ ancho_mm, diametro_mm, barras })`. Las medidas finales admiten números positivos finitos o texto decimal con coma o punto, sin unidades ni separadores de miles. El valor de `barras` debe ser `paralelas` o `perpendiculares`. El llamador confirma que se trata de un cilindro circular recto y aplica previamente la escala.

La propiedad `valido` indica si la entrada se puede evaluar. Un ángulo superior a 30° sigue siendo un cálculo válido. El campo `resultado` utiliza los identificadores del [CSV](datos/casos.csv). Los resultados válidos incluyen las medidas normalizadas. Se devuelve `grados: null` ante un error o en escalera. El campo `mensaje` explica la acción recomendada.

Para la igualdad en radianes se devuelve exactamente 30°. En los demás casos se conserva la conversión sin redondeo de presentación. La interfaz debe usar `resultado` para decidir qué mostrar, aunque dos cifras visibles coincidan. El motor desconoce el giro de la cámara, la lectura digital y los archivos PDF.
