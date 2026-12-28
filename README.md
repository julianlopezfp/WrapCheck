# WrapCheck

¿Conviene girar el EAN-13 antes de imprimir la etiqueta de una botella? WrapCheck ayudará a quien prepara el diseño a comparar dos orientaciones sobre un cilindro circular recto. El diseño del MVP está definido. El [prototipo interactivo](docs/diseno/README.md) permite explorar las dos orientaciones antes de implementar el motor definitivo.

Imagina una lata de pie. Con las barras verticales, las primeras y las últimas pueden quedar ocultas a los lados. Si giras el código 90°, las barras quedan horizontales y la secuencia se lee de arriba abajo o de abajo arriba. La curva puede ocultar parte de la longitud de las barras, pero ya no envuelve la secuencia.

**Ejemplo.** En un envase de 40 mm de diámetro, un código de 30 mm de ancho con barras verticales alcanza 42,97° desde el centro hasta cada extremo. Excede el límite angular de GS1. La primera corrección es girarlo 90° y comprobar que cabe con sus márgenes.

El MVP permitirá introducir medidas o abrir un PDF local y revisar el EAN-13 detectado automáticamente. Una simulación de escáner comparará la lectura digital del código plano y curvado en ambas orientaciones.

El diagnóstico angular se mostrará por separado. No certifica la impresión, el cumplimiento integral de GS1 ni la lectura física.

- [Cómo medir, calcular e interpretar el resultado](docs/criterio.md)
- [Plan del MVP, decisiones y alternativas](docs/MVP.md)

- [Hitos y tareas](docs/BACKLOG.md)
- [Seguimiento en GitHub](https://github.com/julianlopezfp/WrapCheck/milestones)
- [Licencia MIT](LICENSE)
- [Calendario de publicaciones en LinkedIn](docs/comunicacion/README.md)
- [Casos de referencia y etiquetas PDF de prueba](docs/datos/README.md)
- [Procesamiento local y comparativa de bibliotecas](docs/arquitectura/README.md)
