# Órbita 3: maquetación de PlayNext

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | [PlayNext en GitHub Pages](https://aarongnaranjo2007-rgb.github.io/PlayNext/) |
| Página de componentes | [Componentes en GitHub Pages](https://aarongnaranjo2007-rgb.github.io/PlayNext/componentes.html) |
| Archivo de Figma (versión «Entrega Órbita 2») | [Archivo de diseño de PlayNext](https://www.figma.com/design/USQdWFRuLuWW6z78DrRSHk/Plantilla-para-iniciar-proyectos--Community-?node-id=0-1&t=HH2TzeoEcNWjjBkL-1) |

En esta órbita pasé a la web los mockups de Inicio, Preferencias, Recomendación y Ficha del juego. También maqueté Catálogo, Registro, Contacto y Acceso, que forman parte del trabajo de DWEC.

En la demo pública se puede explorar el catálogo y abrir la ficha con su galería aunque la API local esté apagada. La web carga los juegos y los géneros desde `catalogo-publico.json`. [Probar el catálogo](https://aarongnaranjo2007-rgb.github.io/PlayNext/catalogo.html) · [Ver la ficha de Helldivers 2](https://aarongnaranjo2007-rgb.github.io/PlayNext/ficha.html?id=helldivers-2)

## Decisiones

**Sass.** Organicé los estilos por capas con ITCSS. En `main.scss`, `@layer` marca el orden de las capas y `meta.load-css()` carga los parciales. Los objetos como `.o-container` y `.o-stack` me sirven para centrar o apilar contenido. Los parciales de componentes guardan el aspecto y los estados de cada pieza. Usé el mixin `from()` para aplicar los puntos de ruptura y `focus-ring` para reutilizar el foco del teclado. Con `npm run sass` se genera `css/main.css`, que usan los nueve HTML.

**Del sistema al código.** En la Órbita 2 había usado índigo. Para la web elegí la paleta crema, verde y coral. El fondo crema encaja con la idea de que Alex llega cansado después de trabajar y el verde destaca la acción principal. Mantuve en el código nombres semánticos como `--color-primary` y `--color-surface` y actualicé los tonos a los que apuntan. Añadí `--color-outline` para el borde de los campos, `--color-rating` para las valoraciones y `--color-error` para los errores. También hacen falta dos tokens para el estado hover de los botones, que reutilizan tonos de la paleta. Estos ajustes están en el código de la web. El archivo enlazado arriba es la referencia de la Órbita 2.

**Componentes.** Usé nombres BEM en inglés para trasladar al código las piezas que ya tenía en Figma.

| Componente en Figma | Clase en la web | Dónde se ve |
|---|---|---|
| Header | `.header` | La marca y la navegación de todas las pantallas. |
| Button | `.button`, `.button--secondary` | «Elegir por mí» en Inicio y las acciones secundarias, como «Volver al catálogo». |
| Chip | `.chip` | Las etiquetas de un juego y las opciones de Preferencias. |
| Factor Clave | `.key-factor` | Las razones por las que se recomienda el juego. |
| Bloque Compra | `.purchase` | El precio y la tienda en la ficha. |
| Card/Game Recommendation | `.card`, `.card--recommendation` | La tarjeta de Recomendación y las muestras anchas y estrechas. |

En [componentes.html](componentes.html) se pueden probar los botones principales y secundarios, el foco con Tab, el hover y el estado desactivado. También se ven los chips seleccionados, los campos con error, los avisos y el diálogo en claro y oscuro.

En las listas de usuarios y mensajes uso `.records__list > li` porque DWEC genera esas filas sin una clase propia. Algunos botones y tarjetas que genera JavaScript reciben los estilos base de `button` y `article`. Así puedo aprovechar el HTML que ya existe. El diálogo tiene un parcial propio y usa la clase `.project-dialog`.

**Diseño adaptable.** Tomé como referencia los 1280 × 800 px del mockup de escritorio y de la Steam Deck de Alex. A ese ancho caben los filtros al lado del catálogo. Laura usa portátil y la distribución también se adapta si su ventana es más estrecha. Para comprobar cómo se recoloca el contenido con poco espacio, usé también los 360 × 800 px del mockup móvil de Inicio.

- Desde `$bp-md: 48rem`, los accesos rápidos de Inicio pasan a una fila y la cabecera deja más espacio entre los enlaces.
- Desde `$bp-lg: 64rem`, los filtros quedan al lado de los resultados en Catálogo. Registro y Contacto colocan la lista al lado del formulario y la ficha reparte su contenido en dos columnas.
- La tarjeta de Recomendación usa una consulta de contenedor. Los factores se colocan al lado de la portada cuando **el contenedor** llega a `48rem`. Se puede ver en el escaparate, donde una tarjeta estrecha sigue en una columna aunque la ventana sea ancha.

**Modo oscuro y movimiento.** Usé `light-dark()` para que cada token semántico tenga su valor en los dos temas. En la revisión se ajustó el texto de la opción seleccionada en Preferencias, que quedó en 5,76:1 en oscuro, y el texto de ejemplo de los campos, que quedó en 7,69:1. Las transiciones de los botones duran 150 ms y se desactivan si la persona tiene activado el movimiento reducido.

## Imágenes

- El logo usa los dos SVG de PlayNext y ocupa 40 × 40 px en la cabecera. La versión cambia al cambiar el tema del navegador.
- La imagen de Helldivers 2 es una foto de cosplay de John Manard, de 960 × 730 px. Se usa en la recomendación y en la ficha. [Foto en Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GalaxyCon_Columbus_2024_Craftsmanship_Cosplay_Contest_-_Helldivers_Cosplayer.jpg) · [Licencia CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- Las tres miniportadas de la ficha son también de John Manard. Cada una tiene texto alternativo y dimensiones declaradas de 330 × 220 px. [Vista lateral](https://commons.wikimedia.org/wiki/File:Helldivers_Cosplayer_at_GalaxyCon_Raleigh_Craftsmanship_Cosplay_Contest_2024_-_01.jpg) · [Vista de tres cuartos](https://commons.wikimedia.org/wiki/File:Helldivers_Cosplayer_at_GalaxyCon_Raleigh_Craftsmanship_Cosplay_Contest_2024_-_02.jpg) · [Vista frontal](https://commons.wikimedia.org/wiki/File:Helldivers_Cosplayer_at_GalaxyCon_Raleigh_Craftsmanship_Cosplay_Contest_2024_-_03.jpg) · [Licencia CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)

## Validación HTML

En la revisión se validaron los nueve HTML con Nu Html Checker. El resultado fue de **cero errores y 35 avisos** por `role="list"`. Ese rol conserva la semántica de las listas cuando las viñetas se ocultan con CSS en Safari. También se comprobó el reflujo a 320, 360, 768 y 1280 px en Chrome. [Motivo del uso de `role="list"`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style#accessibility)

## Uso de IA y pendientes

Usé IA para comparar la web con los mockups y los apuntes, aplicar ajustes de maquetación, integrar las imágenes y comprobar el resultado. El detalle de cada uso está en el [CHANGELOG.md](CHANGELOG.md).

- Registro, Contacto y Acceso se pueden ver en la demo. Para usar los formularios y guardar datos hace falta arrancar la API local. En el [README](README.md#cómo-ejecutarlo) están los pasos.
- Recomendación muestra el ejemplo de Helldivers 2. Queda por conectar el resultado con las preferencias, generar otra propuesta y añadir el enlace de compra en la ficha.
- Los otros juegos del catálogo aún no tienen imágenes locales.
