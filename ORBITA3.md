# Órbita 3: maquetación de PlayNext

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | |
| Página de componentes | |
| Archivo de Figma (versión "Entrega Órbita 2") | |

## Decisiones

**Sass.** Qué usas además de los parciales, o por qué no lo has necesitado.

**Del sistema al código.** Qué token te faltaba o te sobraba, y qué cambiaste también en Figma.

**Componentes.** Cuáles tienes, con sus variantes y estados.

**Diseño adaptable.** El ancho de referencia de escritorio es 1280 × 800, el del mockup de escritorio y el que se toma para Alex en Steam Deck. El mockup de Inicio a 360 × 800 sirve para comprobar cómo el contenido se reorganiza cuando hay menos espacio. Las medidas se probaron en Chrome con la API local.

- A partir de `$bp-md: 48rem`, Inicio coloca los accesos rápidos en fila y la cabecera usa más separación entre enlaces. A 360 px, los accesos se apilan y los enlaces de navegación pasan a varias filas.
- A partir de `$bp-lg: 64rem`, Catálogo coloca los filtros a la izquierda y da el resto del ancho a los resultados. Registro y Contacto colocan la lista al lado del formulario. Ese umbral permite aprovechar el ancho de escritorio de Alex y comprobar la transición para el portátil de Laura sin atribuirle una resolución concreta.
- La tarjeta de Recomendación cambia a dos columnas cuando **su contenedor** llega a `48rem`. En la muestra estrecha de `componentes.html` utiliza una columna aunque haya espacio de sobra en la ventana.
- En las nueve páginas se comprobó que no hay desplazamiento horizontal a 360, 768, 1024 y 1280 px. La ficha usa dos columnas a partir de `$bp-lg` y una por debajo. Su HTML generado reutiliza las etiquetas y el bloque de precio y tienda. La portada sigue como marcador de posición.

**Modo oscuro.** Qué colores ajustaste al comprobar las pantallas en oscuro.

## Uso de IA y pendientes

Cómo has usado la IA (el detalle, en el `CHANGELOG.md`) y qué ha quedado sin terminar.
