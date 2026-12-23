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
