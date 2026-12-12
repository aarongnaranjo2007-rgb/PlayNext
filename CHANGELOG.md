# CHANGELOG — Uso de IA en PlayNext

## 18/10/2026

Registro de la revisión y documentación del proyecto con IA, organizado por etapas. Las peticiones están resumidas por tema, no transcritas literalmente. La investigación, las personas y el alcance fueron aportados por mí; la IA ayudó a sintetizarlos y redactarlos.

### 01. Hipótesis inicial

- Qué pedí: Incorporar mi hipótesis al brief.
- Qué me devolvió: Una redacción del problema y la necesidad de respaldarlo con datos.
- Qué conservé: La elección individual y con amigos como punto de partida.
- Qué cambié: Separé la hipótesis de las conclusiones de investigación.

### 02. Análisis de referentes

- Qué pedí: Aporté mi análisis de Steam Interactive Recommender y Co-Optimus para redactar el brief.
- Qué me devolvió: Una síntesis de las ideas aplicables a PlayNext.
- Qué conservé: Preferencias claras, recomendación principal e información de jugadores y modalidad.
- Qué cambié: Mantuve las dificultades como observaciones, no como fallos demostrados.

### 03. Entrevistas y encuesta

- Qué pedí: Utilizar las entrevistas P1/P2 y mi encuesta.
- Qué me devolvió: Un apartado de problema respaldado por datos.
- Qué conservé: Dos entrevistas, 12 encuestados y las limitaciones de la muestra.
- Qué cambié: Reemplacé los datos del informe anterior y no añadí una media de decisión.

### 04. Affinity mapping

- Qué pedí: Aporté los seis grupos de hallazgos como base de las personas.
- Qué me devolvió: Una explicación resumida de la construcción de los perfiles.
- Qué conservé: La agrupación y la trazabilidad aportadas.
- Qué cambié: Diferencié evidencias de participantes, observaciones y propuestas de diseño.

### 05. Personas

- Qué pedí: Incorporar las fichas de Alex y Laura.
- Qué me devolvió: Resúmenes de objetivos, frustraciones y contextos.
- Qué conservé: Los perfiles aportados y la prioridad individual.
- Qué cambié: Evité atributos sin fuente. La prioridad se explicó como decisión de alcance.

### 06. MVP

- Qué pedí: Utilizar mi relación de funciones incluidas y excluidas.
- Qué me devolvió: Una síntesis del alcance y sus límites.
- Qué conservé: Recomendación guiada, catálogo y preferencias grupales básicas.
- Qué cambié: Se eliminaron funciones añadidas anteriormente, como buscador y favoritos.

### 07. User flow

- Qué pedí: Aporté los recorridos y su revisión desde Alex y Laura.
- Qué me devolvió: Un resumen de rutas, recuperación y pendientes.
- Qué conservé: La vuelta a preferencias conservando la selección.
- Qué cambié: No se presentó la revisión del flujo como una prueba con participantes.

### 08. Sitemap

- Qué pedí: Incorporar mi inventario y estructura de vistas.
- Qué me devolvió: Una síntesis de las vistas y sus estados.
- Qué conservé: La ficha compartida por catálogo y recomendador.
- Qué cambié: Se corrigió la propuesta de una pantalla Resultado independiente.

### 09. Wireframe de Inicio

- Qué pedí: Ayuda pantalla por pantalla y revisión de mi captura.
- Qué me devolvió: Ajustes de formato, grises, separador, marcador del logotipo y guías.
- Qué conservé: La distribución general y los accesos.
- Qué cambié: Decidí usar 1280 × 800 y confirmé la aplicación de los retoques.

### 10. Componentes

- Qué pedí: Continuar después de aplicar los retoques.
- Qué me devolvió: Pasos para crear la cabecera como componente y colocar una instancia.
- Qué conservé: Las instrucciones como orientación de trabajo.
- Qué cambié: La finalización de componentes e interacciones no quedó confirmada.

### 11. BRIEF.md

- Qué pedí: Redactar el brief con mis materiales y los cinco elementos exigidos.
- Qué me devolvió: Un archivo con problema, MVP, personas, criterios y restricciones.
- Qué conservé: La versión basada en los materiales que aporté, para revisión final.
- Qué cambié: Rechacé las versiones basadas en el informe o centradas solo en retoques.

### 12. Criterios de éxito y restricción ambiental

- Qué pedí: Incluir estos elementos al completar el brief según el enunciado.
- Qué me devolvió: Criterios por tarea y una propuesta ambiental basada en excluir vídeos.
- Qué conservé: Las propuestas dentro del documento generado, pendientes de revisión.
- Qué cambié: No se dieron por obtenidos resultados de pruebas ni mediciones ambientales.

### 13. Registro del uso de IA

- Qué pedí: Organizar el changelog por etapas con petición, respuesta, selección y cambios.
- Qué me devolvió: Varias versiones del registro y esta organización.
- Qué conservé: Los cuatro campos exigidos.
- Qué cambié: Se sustituyeron las peticiones hipotéticas por resúmenes de consultas y materiales realmente compartidos.

## 06/11/2026 · Ajuste de jerarquía en Inicio tras análisis con Stitch

- **Qué le pedí a la IA:** Valoración de la propuesta de Stitch para mantener los accesos directos de "Jugar solo" y "Jugar con amigos" en la pantalla de Inicio vinculados a la preselección en el formulario.
- **Qué me devolvió:** Recomendación de jerarquizar visualmente los elementos: botón primario sólido prominente para "Elegir por mí" y botones secundarios de contorno para los atajos preconfigurados.
- **Qué conservé:** El patrón de atajo rápido de "Jugar solo" y "Jugar con amigos" para precargar el estado correspondiente en la pantalla de preferencias.
- **Qué cambié:** Se redujo el peso visual de los atajos frente al CTA principal mediante estilos secundarios para evitar la competencia visual que existía en el wireframe original de la Órbita 1.

## 06/11/2026 · Descarte de la propuesta de Stitch para Preferencias y validación del diseño final

- **Qué le pedí a la IA (Google Stitch):** Generación de una alternativa rediseñada para la pantalla de "Preferencias de juego".
- **Qué me devolvió:** Una propuesta compleja de doble columna en formato modal, con el modo "Jugar en grupo" activo de forma predeterminada, un selector de número de jugadores visible y un formulario basado en tradicionales casillas de verificación (checkboxes).
- **Qué conservé:** Únicamente la idea de estructurar el contenido en bloques o paneles visualmente acotados para organizar mejor la información.
- **Qué cambié:** Descarte por completo la propuesta de Stitch por varios motivos críticos: obligaba a interactuar con el flujo grupal (incoherente con el happy path individual de Alex), utilizaba checkboxes de difícil interacción táctil en lugar de chips y adoptaba una estructura de ventana modal que rompía la navegación natural. En su lugar, dibujé una pantalla completa con "Jugar solo" preseleccionado (ocultando el contador de jugadores) y transformé las opciones en chips interactivos agrupados en dos tarjetas temáticas claras (Tiempo/Plataforma y Géneros).

## 07/11/2026 · Rediseño de la pantalla de Recomendación

- **Qué le pedí a la IA (Google Stitch):** Generación de una propuesta con jerarquía mejorada para la pantalla de Recomendación.
- **Qué me devolvió:** Un diseño que integra la justificación "¿Por qué encaja contigo hoy?" en un panel lateral con factores clave, añade un indicador de afinidad y un botón directo "Probar con otro juego ↻".
- **Qué conservé:** El panel de justificación por factores clave y el botón de descarte rápido "Probar con otro juego ↻" junto al CTA principal.
- **Qué cambié:** Decidí descartar de forma definitiva las miniportadas secundarias que estaban en el wireframe original de la Órbita 1 para priorizar un layout más limpio y directo para Alex, evitando elementos visuales superfluos antes de entrar a la ficha completa.

## 07/11/2026 · Rediseño de la pantalla de Ficha del juego 

- **Qué le pedí a la IA:** Generación de una estructura visual optimizada para la pantalla final de "Ficha del juego" orientada a la toma de decisión rápida.
- **Qué me devolvió:** Una propuesta a dos columnas con material visual a la izquierda, metadatos y tarjeta de conversión a la derecha, e inclusión de botones secundarios como "Añadir a favoritos" y atajos adicionales.
- **Qué conservé:** El layout en dos columnas para separar datos técnicos de la sinopsis/acción de compra, la jerarquización del botón principal "Jugar en Steam →" en una tarjeta destacada y la inclusión de chips de datos clave (`< 45 min`, verificación en Steam Deck) para la persona principal (Alex).
- **Qué cambié:** Se descartó el botón de "Añadir a favoritos" para mantener estricta coherencia con el alcance del MVP; se reincorporó el carrusel de tres miniportadas bajo la captura principal respetando la identidad del wireframe previo; y se eliminaron enlaces de retroceso redundantes (`< Modificar mis filtros`) dejando una única salida clara hacia la recomendación.

## 07/11/2026 · Construcción del Sistema de Color y Tokens Semánticos 

- **Qué le pedí a la IA:** A partir del inventario de tokens del Paso 1 y de la selección inicial de colores que definí para Playnext (la gama fría slate con base oscura #0B0F19, el acento índigo y el ámbar de soporte), pedí ayuda para estructurar las escalas numéricas completas (50 al 900) y verificar la tabla matemática de contrastes WCAG 2.2 para los modos claro y oscuro.
- **Qué me devolvió:** La propuesta de pasos intermedios para completar las familias cromáticas primitivas, el desglose de ratios de contraste para cada pareja semántica y la justificación teórica basada en la regla 60-30-10 y la reducción de fatiga decisional de Alex.
- - **Qué conservé:** La validación de ratios accesibles (WCAG AA/AAA) calculados para cada pareja y la estructura de comportamiento adaptativo en modo oscuro (donde el botón primario pasa a un tono más luminoso con tipografía oscura para evitar deslumbramientos).
- **Qué cambié:** Mantuve el control directo sobre la paleta: descarté gamas secundarias adicionales sugeridas inicialmente (como tonos cyan) para ceñirme de forma estricta a los tokens y necesidades reales que ya había determinado en mi inventario de la Órbita 1.

## 07/11/2026 · Definición de Tipografía, Escala Proporcional y Semántica HTML 

- **Qué le pedí a la IA:** Orientación para estructurar la escala tipográfica de 7 niveles, verificar la correspondencia con las etiquetas HTML a partir de mis wireframes rediseñados y plantear el bloque de prueba de texto al 200 % exigido por WCAG 1.4.4.
- **Qué me devolvió:** Una propuesta inicial de escala con textos genéricos y dos pesos adicionales (incluyendo Bold 700), junto con una tabla preliminar con niveles repetidos.
- **Qué conservé:** El uso de Plus Jakarta Sans como familia única de Google Fonts, la tabla de correspondencia semántica que explica cómo el sistema sustituye el estilo nativo del navegador y el planteamiento del test de ampliación al 200 % con Auto Layout.
- **Qué cambié:** Unifiqué el peso del logotipo a Semi-Bold (600) para ceñirme de forma estricta a solo dos archivos de descarga (400 y 600) según las pautas WSG; corregí los textos de ejemplo para utilizar exclusivamente los copys reales de mis pantallas rediseñadas (Inicio, Preferencias, Recomendación y Ficha); y fusioné la fila duplicada de `body-md` en la tabla HTML para agrupar párrafos `<p>` y enlaces `<a>` bajo el mismo token visual.

## 08/11/2026 · Paso 6: Iconografía, componentes y auditoría ética

### Qué pedí
- Consulta sobre la corrección visual del componente de botón en Figma (eliminación del recuadro del icono y ajuste de la altura a 56 px con Auto Layout).
- Verificación de la nomenclatura de variantes (`Primary`, `Secondary`, `Focus`) para resolver avisos de capas no válidas en Figma.
- Revisión de la correspondencia de tokens semánticos en modo claro para las variantes del botón (`color/primary`, `color/secondary-container`, `color/outline-variant`).
- Asistencia en la estructuración de la documentación del Paso 6: desglose del inventario de Atomic Design y redacción de la auditoría preventiva de patrones engañosos (Dark Patterns).

### Qué me devolvió
- Indicaciones técnicas para desacoplar el trazo del contenedor del icono SVG y reajustar los paddings verticales para fijar la altura en 56 px.
- Especificación de códigos HEX exactos a partir de la tabla de tokens del proyecto para aplicar a cada estado del botón.
- Propuesta de estructura para el inventario de componentes clasificado por niveles atómicos (átomos, moléculas y organismos) y patrones conocidos.
- Criterios de diseño ético centrados en evitar FOMO, opciones preseleccionadas y asimetría de navegación para la auditoría de la interfaz.

### Qué conservé
- La resolución técnica para limpiar el trazo del icono y la estructura de 3 variantes dentro del conjunto de componentes `Button`.
- La asignación exacta de tokens semánticos: Indigo-600 para `Primary`, Slate-100 para `Secondary` y el anillo accesible exterior para `Focus`.
- La tabla de inventario de Atomic Design con la catalogación de elementos de Playnext.
- Los 4 puntos de la auditoría ética sobre patrones engañosos aplicados a las pantallas del proyecto.
### Qué cambié
- Se descartó presentar la auditoría ética en formato de tabla para evitar saturar el lienzo visualmente, adaptándola a una tarjeta de texto estructurada con viñetas.
- Se adaptó el contenido textual de la variante secundaria a `← Volver a la recomendación` para mantener coherencia estricta con las decisiones descritas en la auditoría ética.

08/11/2026 · Construcción del Sistema de Componentes, Ensamblaje Atómico y Validación de Modo Oscuro
- Qué le pedí a la IA: Asistencia técnica para completar los componentes de la biblioteca (Paso 7), resolver errores de desbordamiento en Auto Layout (botón fuera del contenedor y textos cortados), empaquetar el bloque de compra y el organismo de la tarjeta de recomendación a 2 columnas con tokens, y auditar el funcionamiento del modo oscuro a través de las variables semánticas.
- Qué me devolvió: Guías paso a paso de Auto Layout para resolver desbordamientos forzando `Hug contents` y `Fill container`, instrucciones para tokenizar la cabecera (Navbar), el bloque de decisión de compra (`Split Action Bar`) y el organismo `Card/Game Recommendation`, la indicación para localizar el conmutador de modos de variable en el panel de Apariencia de Figma y la verificación de accesibilidad visual en modo oscuro.
- Qué conservé: La arquitectura basada en Atomic Design (átomos para botones y chips; moléculas para navbar y bloque de compra; organismo para la tarjeta de recomendación); la asignación estricta de tokens de espaciado (`spacing/1` a `spacing/6`), radios de esquina (`radius/sm`, `radius/md`, `radius/full`) y elevaciones (`elevation/level-1`); y la prueba en un lienzo de test a 1280 × 800 px para validar que el cambio de Light a Dark no rompiera contrastes ni jerarquías visuales.
- Qué cambié: Ajusté el uso tipográfico del bloque de compra utilizando `typography/label-md · 12/16` en lugar de una variante inexistente (`body-sm`) para ceñirme a mis 8 estilos oficiales; corregí el valor por defecto de la propiedad de texto en el bloque de compra para mantener el dato real `39,99 €` en lugar del término genérico `Price`; y redimensioné el marco de la columna izquierda de la tarjeta a `Hug contents` para evitar que la sinopsis del juego quedara truncada por debajo del contenedor.

## 08/11/2026 · Paso 8: Construcción de mockups, diseño responsive, modo oscuro y cierre de entrega

### Uso de IA (Gemini) — Auditoría de mockups del happy path (`02_Preferencias`, `03_Recomendación` y `04_Ficha del juego`)
- **Qué le pedí:** Revisar el estado de mis pantallas del happy path a partir de mis capturas de Figma y registros de capas para detectar errores de Auto Layout, desbordamientos respecto al alto de 800 px, textos o componentes duplicados y colores o espaciados sin vincular a variables semánticas.
- **Qué me devolvió:** 
  1. En `02_Preferencias`: indicaciones para ampliar la columna central (de 348 px a 596 px) y reducir paddings para evitar que el botón inferior se saliera del marco de 800 px, además de sustituir la fuente Inter remanente por Plus Jakarta Sans y corregir la opción duplicada en el selector de modalidad.
  2. En `03_Recomendación`: aviso sobre el corte inferior de la botonera, el uso de un color negro fijo en el botón primario en vez de `color/primary`, tres trazos sueltos en los iconos y la repetición del mismo texto en los 3 factores clave.
  3. En `04_Ficha del juego`: pautas para hacer visibles los marcadores de posición de la galería, sustituir la tarjeta duplicada de datos técnicos de la columna derecha por el bloque de requisitos y corregir la etiqueta del enlace inferior de retorno.
- **Qué conservé:** Las correcciones de Auto Layout (`Fill container` y ajuste de gaps con tokens `spacing/3` y `spacing/4`), la vinculación del 100 % de rellenos y trazos a variables semánticas (`color/primary`, `color/outline-variant`, `color/surface-container`) y la estructuración de las dos columnas sobre la retícula de 12 columnas.
- **Qué cambié:** Ajusté manualmente en Figma las dimensiones de las cajas de marcadores de posición de la galería, redacté e integré los textos definitivos de cada factor de recomendación y requisitos según mi wireframe rediseñado, y decidí mantener los niveles de la escala tipográfica aplicados en pantalla documentando su correspondencia en la guía.

### Uso de IA (Gemini) — Adaptación al segundo ancho móvil (360 × 800 px) y prototipo
- **Qué le pedí:** Cómo solucionar el desbordamiento de los textos y botones al duplicar la pantalla principal `01_Home` al ancho móvil de 360 × 800 px, y cómo estructurar el resumen de entrega en `ORBITA2.md`.
- **Qué me devolvió:** Instrucciones para ocultar los enlaces secundarios de navegación en móvil, cambiar el contenedor Hero y los textos a `Fill container`, apilar en vertical los botones de acceso rápido asegurando una altura mínima táctil de 44 px, y una plantilla base para `ORBITA2.md`.
- **Qué conservé:** La configuración de Auto Layout vertical para los botones en 360 px, el ajuste de anchos a `Fill container` para evitar desbordamientos horizontales y la estructura del documento de entrega.
- **Qué cambié:** Reajusté por mi cuenta la alineación vertical del bloque Hero en el marco móvil, configuré manualmente los enlaces interactivos del prototipo (`figma.com/proto/`) entre las cuatro pantallas y completé los enlaces y comprobaciones reales de mi archivo de Figma en el repositorio.

## Órbita 3 · Uso de IA

### HTML semántico con BEM
- **Qué pedí:** poner clases BEM a las 9 pantallas.
- **Qué me devolvió:** cabecera común, `index`, clases en `catalogo`, `registro`, `contacto`, `acceso` y `ficha`, y la sangría de los 9 archivos.
- **Qué conservé:** la semántica (`fieldset`/`legend`, `article`, `section`, `nav`), los textos de Figma y todos los `id` y `name` que usa mi JavaScript.
- **Qué cambié:** quité el «Saltar al contenido» que añadió sin que saliera del enunciado, quité los div innecesarios de aquella versión del HTML, elegí las clases en inglés y renombré `hero__actions` a `hero__quick-access` para que coincida con mi Figma.

### Paleta de color propia
- **Qué pedí:** ayuda para sustituir las escalas de Tailwind, que el profesor señaló en Figma, por un color mío con personalidad gaming.
- **Qué me devolvió:** escalas generadas en OKLCH y varias galerías de opciones con modo claro y oscuro, con el contraste calculado. Fueron un morado, más de 30 paletas y 4 estilos completos con letra y formas.
- **Qué conservé:** la V7b (verde botella, crema y coral). La elegí yo, y la idea sale de mi BRIEF: Alex llega cansado (calma) pero no debe cerrar Steam sin jugar (acción en verde).
- **Qué cambié:** descarté mi morado inicial y todas las demás opciones, y descarté cambiar la tipografía de mi Figma.

### Tokens
- **Qué pedí:** pasar a CSS las variables de Figma con los mismos nombres y modo oscuro.
- **Qué me devolvió:** `settings/_tokens.scss` con primitivos y semánticos con `light-dark()`, espaciado y radios en rem, tipografía con altura de línea sin unidad y `clamp()` en el título, y elevación. Antes leyó mis variables, estilos de texto y efectos en Figma.
- **Qué conservé:** los nombres semánticos de Figma. Solo cambian los primitivos a los que apuntan.
- **Qué cambié:** añadí `--color-outline`, `--color-rating` y `--color-error`, que no estaban en Figma. Los nombres de la sintaxis de código de Figma estaban mal (`surface` con prefijo, `on-surface` sin sintaxis), así que en el código uso los correctos.

### Ajustes de componentes y maquetación 

- **Qué pedí** Comparar PlayNext con Figma, ajustar los componentes y revisar la distribución en escritorio y móvil. También pedí cotejar las técnicas de CSS con los apuntes.
- **Qué me devolvió** Una comparación con los mockups y explicaciones sobre la organización de los componentes y el diseño adaptable. También aplicó cambios de HTML y Sass en mi copia local y ajustó el marcado generado de la ficha para que Grid pudiera colocarlo en una o dos columnas.
- **Qué conservé** La paleta, los tokens, ITCSS, BEM y la consulta de contenedor de la tarjeta.
- **Qué cambié** Decidí reservar el recuadro de los avisos para los errores y usar tonos que ya estaban en mi paleta para el estado hover. Pedí que los ajustes siguieran las técnicas de los apuntes.

### Logo, portada y miniportadas 

- **Qué pedí** Un prompt para preparar el logo, integrar las dos versiones SVG y buscar imágenes de Helldivers 2 con licencia abierta.
- **Qué me devolvió** Un prompt para el símbolo y varias fotografías que podía comparar. Una vez elegida la foto, integró en el proyecto el logo y la galería. Añadió las dimensiones y los textos alternativos al código y los créditos de las fotografías a `ORBITA3.md`.
- **Qué conservé** Los dos SVG que entregué, el tamaño del símbolo en la cabecera y la disposición de tres miniportadas de mi Figma.
- **Qué cambié** Descarté la primera foto de Helldivers y pedí una toma más frontal para la portada.

### Modo oscuro y validación final 

- **Qué pedí** Revisar las nueve páginas, comprobar el contraste y el movimiento reducido, validar el HTML y probar los recorridos con la API local.
- **Qué me devolvió** Una revisión del contraste, del movimiento reducido y del HTML. Aplicó los ajustes de contraste y añadió la demostración del diálogo en los dos temas. Validó los nueve HTML con Nu Html Checker y probó Catálogo, Ficha, Registro, Acceso y Contacto con una copia de la base de datos.
- **Qué conservé** La paleta del proyecto, las transiciones cortas para quien no tenga activado el movimiento reducido y el rol explícito de las listas de contenido sin viñetas para preservar su semántica en Safari.
- **Qué cambió en el proyecto** La ficha muestra un encabezado durante la carga. El diálogo pasó a un parcial Sass propio y el mensaje de acceso correcto usa la variante de confirmación. `ORBITA3.md` recoge la validación y explica qué pantallas necesitan la API local.

### Comprobaciones de cierre

- Los nueve HTML se validaron localmente con Nu Html Checker y dieron cero errores. Quedaron avisos por `role="list"`, justificados en `ORBITA3.md`.
- En la revisión final, las nueve páginas se probaron en Firefox a 320, 360, 768 y 1280 px. También se comprobó el modo oscuro y la preferencia de movimiento reducido.
