# PlayNext

**Aplicación publicada:** https://aarongnaranjo2007-rgb.github.io/PlayNext/

> En la demo pública se pueden consultar el catálogo y las fichas con datos de ejemplo. Para probar Registro, Contacto, Acceso y Mi cuenta con la API local, sigue "Cómo ejecutarlo".

Proyecto individual para Diseño de Interfaces Web y Desarrollo Web en Entorno Cliente: investigación, diseño y desarrollo de PlayNext, una aplicación que ayuda a elegir a qué videojuego jugar.

## Documentación

- [Brief del proyecto](BRIEF.md)
- [Órbita 2: sistema visual](ORBITA2.md)
- [Órbita 3: maquetación](ORBITA3.md)
- [Registro de uso de IA](CHANGELOG.md)

## Cómo ejecutarlo

Los datos vienen de una API falsa hecha con json-server, así que hacen falta dos cosas en marcha a la vez:

1. `npm install` (solo la primera vez).
2. En una terminal: `npm run api`. Arranca json-server en `http://localhost:3000` con los datos de `db.json`. Esta terminal tiene que quedarse abierta.
3. En otra terminal: sirve la web con un servidor estático (por ejemplo Live Server o `python -m http.server 5500`) y abre `index.html`.

La aplicación es una SPA: `index.html` actúa como shell y la navegación se hace por rutas hash (`#/...`) sin recargar la página.

Usuario de prueba para acceder: `alex` / `alex@ejemplo.com`.

Otros scripts:

- `npm run lint`: comprueba el código de `js/` con ESLint.
- `npm run format`: formatea el código de `js/` con Prettier.
- `npm run sass`: compila `scss/` a `css/main.css`.

### Estilo de código

Prettier da formato al código (comillas dobles, punto y coma, 2 espacios; configurado en `.prettierrc`) y ESLint revisa errores como variables sin declarar. Antes de cada commit paso `npm run format` y `npm run lint`.

## Mapa de pantallas

### Recorridos

- **Recorrido principal (Alex, juega solo):** Inicio → Elegir por mí / Jugar solo → Preferencias (`#/preferencias?modo=solo`) → Ver recomendación → Recomendación → Ver detalles del juego → Ficha del juego → Volver a la recomendación.
- **Recorrido en grupo (Laura):** Inicio → Jugar con amigos → Preferencias (`#/preferencias?modo=grupo`, modo grupo y número de jugadores) → Recomendación → Ficha del juego.
- **Recorrido de exploración:** Inicio → Explorar Catálogo → Filtros → Ficha del juego → Volver al catálogo.
- **Recorrido de registro:** Registro → rellenar el formulario → Guardar → el usuario aparece en "Usuarios".
- **Recorrido de cuenta:** Acceder → usuario y correo → Entrar → Mi cuenta → Editar datos (sin volver a meter contraseña) o Borrar cuenta de prueba.
- **Recorrido de contacto:** Contacto → rellenar el formulario → Enviar → el mensaje aparece en "Mensajes enviados" → al volver, nombre y correo ya están rellenados.

### Vistas y datos que muestra cada una

| Vista | Ruta | Qué muestra |
|---|---|---|
| Inicio | `#/` | Pregunta principal, botón "Elegir por mí" y accesos directos "Jugar solo" y "Jugar con amigos". |
| Preferencias | `#/preferencias` | Formulario: modo (solo o en grupo), número de jugadores (solo en grupo), tiempo disponible, plataforma y géneros. Botones "Ver recomendación", "Restablecer filtros" y "Cancelar". |
| Recomendación | `#/recomendacion` | Un juego compatible con las preferencias: portada, título, valoración, géneros, plataforma, duración, sinopsis y motivos de por qué encaja. Acciones: "Modificar mis filtros", "Probar con otro juego" y "Ver detalles del juego". Mensajes si no hay preferencias en memoria o si no hay juegos compatibles. |
| Catálogo | `#/catalogo` | Búsqueda, ordenación, filtros (modo, jugadores, tiempo, plataforma y géneros), contador y tarjetas de juego. Mensaje si ningún juego cumple los filtros. |
| Ficha del juego | `#/juego/:id` | Portada, título, valoración, géneros, duración, sinopsis, jugadores, plataforma, compatibilidad, modos, espacio, requisitos, precio y tienda. Enlace para volver a la recomendación o al catálogo, según el origen. Mensaje si el juego no existe. |
| Registro | `#/registro` | Formulario de cuenta (usuario, correo, contraseña, repetir contraseña, fecha de nacimiento y aceptar condiciones) y lista "Usuarios". |
| Mi cuenta | `#/mi-cuenta` (protegida) | Datos del usuario con sesión activa y formulario para editar o borrar la propia cuenta. Al editar no se pide contraseña. |
| Contacto | `#/contacto` | Formulario de consulta (nombre, correo, teléfono opcional, motivo, "Prefiero que me llaméis" y mensaje con contador). Lista "Mensajes enviados" con borrar. |
| Acceso | `#/acceso` | Formulario con nombre de usuario y correo, botón "Entrar" y mensaje si los datos no coinciden. |
| Sobre el proyecto | Modal en la cabecera | Qué es PlayNext y cómo usarlo; el texto se carga de `ayuda.txt`. |

## Backlog

Ordenado por prioridad.

| # | Pieza | Cómo se prueba | Estado |
|---|---|---|---|
| 1 | Datos de juegos y géneros relacionados | `db.json` tiene juegos y géneros servidos por json-server; cada juego referencia sus géneros por `id`. | Hito 1 → Hito 3 |
| 2 | Menú de navegación común | Desde la cabecera se llega a Inicio, Catálogo, Registro, Contacto y Acceder/Mi cuenta. | Hito 1 → Hito 4 |
| 3 | Listado de juegos en tarjetas | El catálogo muestra una tarjeta por juego generada desde JavaScript. | Hito 1 |
| 4 | Ficha del juego | Al pulsar "Ver detalles" se abre la ficha con todos los datos del juego elegido. | Hito 1 |
| 5 | Juego no encontrado | `#/juego/inventado` muestra un aviso en lugar de un error. | Hito 1 → Hito 4 |
| 6 | Formulario de preferencias individuales | Se pueden elegir modo, tiempo, plataforma y géneros; si falta un dato obligatorio aparece aviso junto al campo y no avanza. | Hito 4 |
| 7 | Recomendación según preferencias | Al enviar preferencias se muestra un juego compatible del catálogo (selección en memoria). | Hito 4 |
| 8 | Motivos de la recomendación | La recomendación explica por qué encaja (tiempo/plataforma/género/modo según selección). | Hito 4 |
| 9 | Probar con otro juego | Muestra otro juego compatible sin repetir en la misma búsqueda; al agotarse avisa y desactiva el botón. | Hito 4 |
| 10 | Modificar filtros conservando la selección | Al volver a Preferencias se restauran las opciones de la última búsqueda. | Hito 4 |
| 11 | Ficha desde la recomendación | La ficha abierta desde la recomendación ofrece volver a la recomendación. | Hito 4 |
| 12 | Enlace a la tienda | Pendiente: faltan URLs reales de tienda en los datos. | Pendiente |
| 13 | Preferencias en grupo | En modo grupo aparece el número de jugadores (entero 2-8, obligatorio); se valida. | Hito 4 |
| 14 | Accesos directos de Inicio | "Jugar solo" y "Jugar con amigos" abren Preferencias con el modo ya marcado por URL. | Hito 4 |
| 15 | Sin juegos compatibles / sin preferencias | Si no hay coincidencias muestra mensaje con acción; si se entra a `#/recomendacion` sin preferencias en memoria muestra enlace a Preferencias. | Hito 4 |
| 16 | Error de carga | Con json-server parado, las vistas muestran aviso en lugar de romperse (falta botón "Reintentar"). | Hito 3 (parcial) |
| 17 | Contador de resultados | El catálogo muestra cuántos juegos hay en el listado. | Hito 1 |
| 18 | Filtros del catálogo | Búsqueda, tiempo, modo, jugadores, plataforma y géneros se combinan; multiselección por OR; jugadores por rango. | Hito 4 |
| 19 | Limpiar filtros | "Limpiar filtros" vuelve a mostrar todos los juegos. | Hito 3 → Hito 4 |
| 20 | Ordenar el catálogo | El listado se ordena por valoración o por título. | Hito 3 |
| 21 | Ventana "Sobre el proyecto" | El botón de la cabecera abre la ventana y se cierra con "Entendido" o "Cerrar". | Hito 1 |
| 22 | Almacenamiento | `almacen.js` centraliza GET/POST/PUT/DELETE con `fetch`; los datos siguen al recargar. | Hito 2 → Hito 3 |
| 23 | Registro con validación | El formulario muestra error junto a cada campo incorrecto y no guarda hasta que todo es válido. | Hito 2 |
| 24 | Lista de usuarios | La vista "Usuarios" muestra los registrados. | Hito 2 → Hito 4 |
| 25 | Contacto con validación | El formulario valida cada campo; si se marca "Prefiero que me llaméis", el teléfono es obligatorio. | Hito 2 |
| 26 | Contador de caracteres | El contador del mensaje cambia al escribir y vuelve a 0 al enviar. | Hito 2 |
| 27 | Mensajes enviados | Los mensajes enviados aparecen en la lista y se pueden borrar con confirmación. | Hito 2 |
| 28 | Recordar los datos de contacto | Tras enviar un mensaje, al volver a Contacto el nombre y el correo aparecen rellenados (cookie). | Hito 2 |
| 29 | Buscador del catálogo | Al escribir, el listado se actualiza; si no hay ninguno, aparece mensaje de lista vacía. | Hito 3 |
| 30 | Ayuda desde fichero de texto | El modal carga `ayuda.txt`; si falla, muestra un aviso. | Hito 3 |
| 31 | Inicio de sesión simulado | Con `alex` / `alex@ejemplo.com` se entra; con datos inexistentes sale error junto al formulario. | Hito 3 |
| 32 | Cabecera con sesión | Al entrar o salir, la cabecera cambia entre "Acceder" y "Hola, usuario" + "Mi cuenta" + "Cerrar sesión". | Hito 3 → Hito 4 |
| 33 | Mi cuenta y protección de rutas | "Mi cuenta" (`#/mi-cuenta`) requiere sesión; permite editar/borrar la cuenta propia usando el ID de sesión. Sin sesión o al cerrar sesión, redirige a Acceso. Registro queda abierto para alta. | Hito 4 |

## Hito 4: SPA, preferencias y cierre

### Qué se ha hecho

- SPA con `index.html` como shell y router por hash (`js/router.js`, `js/app.js`, vistas en `js/vistas/`).
- Preferencias → Recomendación con selección en memoria: filtros por modo, tiempo, plataforma, género y número de jugadores; multiselección OR en plataforma/género; sin coincidencias y sin preferencias en memoria con estados diferenciados.
- "Probar con otro juego" sin repetir candidatos en la misma búsqueda; al agotarse se desactiva y se avisa.
- Catálogo con filtros combinados (modo, jugadores, tiempo, plataforma, género), búsqueda y ordenación; guarda anti-respuesta obsoleta en `js/vistas/catalogo.js`.
- "Mi cuenta" protegida por router (`requiereSesion`): editar/borrar cuenta propia con ID de sesión activa; redirección a Acceso si no hay sesión o al cerrar sesión.
- `componentes.html` se mantiene como página independiente y usa `js/main.js`.

### Pendiente / comprobación manual

- Pieza 12: enlace real a tienda (faltan URLs en datos).
- Botón "Reintentar" en errores de carga.
- Comprobación manual completa en navegador: navegación SPA, recarga/Atrás/Adelante, formularios, cookie de contacto, protección de rutas y responsive.

## Nota sobre los datos

Los datos de los juegos (precios, plataformas, duración y valoraciones) son ilustrativos y orientativos, creados para este proyecto académico. No son datos oficiales de las tiendas.
