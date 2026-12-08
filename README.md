# PlayNext

**Aplicación publicada:** https://aarongnaranjo2007-rgb.github.io/PlayNext/

> Desde el Hito 3 los datos vienen de json-server en local, así que la versión publicada muestra el aviso de error de conexión. Para verla completa, sigue «Cómo ejecutarlo».

Proyecto individual para Diseño de Interfaces Web y Desarrollo Web en Entorno Cliente: investigación, diseño y desarrollo de PlayNext, una aplicación que ayuda a elegir a qué videojuego jugar.

## Documentación

- [Brief del proyecto](BRIEF.md)
- [Órbita 2: sistema visual](ORBITA2.md)
- [Órbita 3: maquetación](ORBITA3.md)
- [Registro de uso de IA](CHANGELOG.md)

## Cómo ejecutarlo

Desde el Hito 3 los datos vienen de una API falsa hecha con json-server, así que hacen falta dos cosas en marcha a la vez:

1. `npm install` (solo la primera vez).
2. En una terminal: `npm run api`. Arranca json-server en `http://localhost:3000` con los datos de `db.json`. Esta terminal tiene que quedarse abierta.
3. En otra terminal o con Live Server: abre la web (por ejemplo `index.html` con Live Server en el puerto 5500).

Usuario de prueba para acceder: `alex` / `alex@ejemplo.com`.

Otros scripts:

- `npm run lint`: comprueba el código de `js/` con ESLint.
- `npm run format`: formatea el código de `js/` con Prettier.
- `npm run sass`: compila `scss/` a `css/main.css`.

### Estilo de código

Prettier da formato al código (comillas dobles, punto y coma, 2 espacios; configurado en `.prettierrc`) y ESLint revisa errores como variables sin declarar. Antes de cada commit paso `npm run format` y `npm run lint`.

## Mapa de pantallas

### Recorridos

- **Recorrido principal (Alex, juega solo):** Inicio → Elegir por mí → Preferencias → Ver recomendación → Recomendación → Ver detalles del juego → Ficha del juego → Jugar en la tienda.
- **Recorrido en grupo (Laura):** Inicio → Jugar con amigos → Preferencias (modo grupo y número de jugadores) → Recomendación → Ficha del juego.
- **Recorrido de exploración:** Inicio → Explorar Catálogo → Filtros → Ficha del juego.
- **Recorrido de registro:** Registro → rellenar el formulario → Guardar → el usuario aparece en «Usuarios» → Editar o Borrar.
- **Recorrido de contacto:** Contacto → rellenar el formulario → Enviar → el mensaje aparece en «Mensajes enviados» → al volver, nombre y correo ya están rellenados.
- **Recorrido de acceso:** Acceder → usuario y correo → Entrar → la cabecera muestra «Hola, alex» y «Cerrar sesión» → en Registro aparecen «Editar» y «Borrar» solo en tu usuario.

### Vistas y datos que muestra cada una

| Vista | Archivo | Qué muestra |
|---|---|---|
| Inicio | `index.html` | Pregunta principal, botón «Elegir por mí» y accesos directos «Jugar solo» y «Jugar con amigos». |
| Preferencias | `preferencias.html` | Formulario: modo (solo o en grupo), número de jugadores (solo en grupo), tiempo disponible, plataforma y géneros (de la lista de géneros). Botones «Ver recomendación», «Restablecer filtros» y «Cancelar». |
| Recomendación | `recomendacion.html` | Un juego compatible con las preferencias: portada, título, valoración, géneros, plataforma, duración, sinopsis breve y tres motivos de por qué encaja. Botones «Probar con otro juego», «Ver detalles del juego» y «Modificar filtros». Mensaje si no hay juegos compatibles o si falla la carga. |
| Catálogo | `catalogo.html` | Filtros (modo, jugadores, tiempo, plataforma y géneros), número de resultados, ordenación y tarjetas de juego con título, valoración, duración, géneros y enlace «Ver detalles». Mensaje si ningún juego cumple los filtros. |
| Ficha del juego | `ficha.html?id=<id>` | Portada, título, valoración, géneros, duración, sinopsis, jugadores, plataforma, compatibilidad, modos, espacio, requisitos, precio y tienda con enlace externo. Enlace para volver al catálogo o a la recomendación, según desde dónde se llegue. Mensaje si el juego no existe. |
| Registro | `registro.html` | Formulario de cuenta (usuario, correo, contraseña, repetir contraseña, fecha de nacimiento y aceptar condiciones) con botones «Guardar» y «Cancelar». Lista «Usuarios» con los registrados; con sesión iniciada aparecen «Editar» y «Borrar» solo en tu usuario, y al editar no se pide contraseña. |
| Contacto | `contacto.html` | Formulario de consulta (nombre, correo, teléfono opcional, motivo, «Prefiero que me llaméis» y mensaje con contador de caracteres). Lista «Mensajes enviados» con botón «Borrar». |
| Acceso | `acceso.html` | Formulario con nombre de usuario y correo, botón «Entrar» y mensaje si los datos no coinciden. Al entrar, la cabecera de todas las páginas muestra el nombre y el botón «Cerrar sesión». |
| Sobre el proyecto | Ventana dentro de cada página | Qué es PlayNext y cómo usarlo; este segundo texto se carga de `ayuda.txt`. Se abre desde la cabecera y se cierra con «Entendido» o con «Cerrar». |

## Backlog

Ordenado por prioridad. Primero la base, después el recorrido de la persona principal (Alex), luego el de grupo (Laura), la exploración y los estados especiales, después los formularios y el almacenamiento, y por último la API, la búsqueda y la sesión.

| # | Pieza | Cómo se prueba | Estado |
|---|---|---|---|
| 1 | Datos de juegos y géneros relacionados | `db.json` tiene 15 juegos y 6 géneros servidos por json-server; cada juego referencia sus géneros por `id`. | Hito 1 · Hito 3 |
| 2 | Menú de navegación común | Desde la cabecera de cualquier página se llega a Inicio, Catálogo, Registro, Contacto y Acceder. | Hito 1 · Hito 3 |
| 3 | Listado de juegos en tarjetas | El catálogo muestra una tarjeta por juego generada desde JavaScript. | Hito 1 |
| 4 | Ficha del juego | Al pulsar «Ver detalles» se abre la ficha con todos los datos del juego elegido. | Hito 1 |
| 5 | Juego no encontrado | `ficha.html?id=inventado` muestra un aviso en lugar de un error. | Hito 1 |
| 6 | Formulario de preferencias individuales | Se pueden elegir tiempo, plataforma y géneros, y el formulario avisa si falta un dato obligatorio. | Pendiente |
| 7 | Recomendación aleatoria | Al enviar las preferencias se muestra un juego al azar entre los compatibles. | Pendiente |
| 8 | Motivos de la recomendación | La recomendación explica en tres puntos por qué encaja (tiempo, plataforma y género). | Pendiente |
| 9 | Probar con otro juego | El botón muestra otro juego compatible sin repetir; si no quedan, lo indica. | Pendiente |
| 10 | Modificar filtros conservando la selección | Al volver a Preferencias siguen marcadas las opciones elegidas. | Pendiente |
| 11 | Ficha desde la recomendación | La ficha abierta desde la recomendación ofrece volver a la recomendación. | Pendiente |
| 12 | Enlace a la tienda | «Jugar en Steam» abre la página del juego en la tienda. | Pendiente |
| 13 | Preferencias en grupo | En modo grupo aparece el número de jugadores, que rechaza valores no válidos. | Pendiente |
| 14 | Accesos directos de Inicio | «Jugar solo» y «Jugar con amigos» abren Preferencias con ese modo ya marcado. | Pendiente |
| 15 | Sin juegos compatibles | Si ningún juego cumple las preferencias, se muestra un mensaje con una acción para continuar. | Pendiente |
| 16 | Error de carga | Con json-server parado, cada vista muestra un aviso en lugar de romperse (falta el botón «Reintentar»). | Hito 3 (parcial) |
| 17 | Contador de resultados | El catálogo muestra cuántos juegos hay en el listado. | Hito 1 |
| 18 | Filtros del catálogo | El filtro por tiempo de juego se aplica en el servidor y actualiza listado y contador. Los demás filtros aún no funcionan. | Hito 3 (parcial) |
| 19 | Limpiar filtros | «Limpiar filtros» vuelve a mostrar todos los juegos. | Hito 3 |
| 20 | Ordenar el catálogo | El listado se ordena por valoración o por título desde el servidor. | Hito 3 |
| 21 | Ventana «Sobre el proyecto» | El botón de la cabecera abre la ventana, y «Entendido» o la X la cierran. | Hito 1 |
| 22 | Almacenamiento | `almacen.js` lee, crea, actualiza y borra en json-server con `fetch`; los datos siguen al recargar y se ven en `db.json`. | Hito 2 · Hito 3 |
| 23 | Registro con validación | El formulario de registro muestra un error junto a cada campo incorrecto y no guarda hasta que todo es válido. | Hito 2 |
| 24 | Lista de usuarios | La vista «Usuarios» muestra los registrados; «Editar» rellena el formulario y «Borrar» pide confirmación. | Hito 2 |
| 25 | Contacto con validación | El formulario de contacto valida cada campo; si se marca «Prefiero que me llaméis», el teléfono es obligatorio. | Hito 2 |
| 26 | Contador de caracteres | El contador del mensaje cambia al escribir y vuelve a 0 al enviar. | Hito 2 |
| 27 | Mensajes enviados | Los mensajes enviados aparecen en la lista y se pueden borrar con confirmación. | Hito 2 |
| 28 | Recordar los datos de contacto | Tras enviar un mensaje, al volver a Contacto el nombre y el correo aparecen rellenados. | Hito 2 |
| 29 | Buscador del catálogo | Al escribir, el listado se actualiza con los juegos que contienen el texto; si no hay ninguno, aparece el mensaje de lista vacía. | Hito 3 |
| 30 | Ayuda desde fichero de texto | La ventana «Sobre el proyecto» carga `ayuda.txt`; si falla, muestra un aviso. | Hito 3 |
| 31 | Inicio de sesión simulado | Con `alex` / `alex@ejemplo.com` se entra; con datos que no existen sale un error junto al formulario, sin `alert`. | Hito 3 |
| 32 | Cabecera con sesión | Al entrar o salir, la cabecera cambia entre «Acceder» y «Hola, usuario» + «Cerrar sesión» sin recargar. | Hito 3 |
| 33 | Usuarios según la sesión | Sin sesión no hay botones en la lista; con sesión solo puedes editar o borrar tu usuario, y al editar no se pide contraseña. | Hito 3 |

## Hito 2: formularios, validación y almacenamiento

### Mapa de validación

**Registro**

| Campo | Regla | Mensaje de error |
|---|---|---|
| Nombre de usuario | Obligatorio, de 3 a 20 caracteres | «Este campo es obligatorio.» / «El nombre debe tener al menos 3 caracteres.» |
| Correo electrónico | Obligatorio, formato `texto@texto.dominio` | «Este campo es obligatorio.» / «Escribe un correo válido, por ejemplo nombre@correo.com.» |
| Contraseña | Obligatoria, mínimo 8 caracteres, una mayúscula y un número | «La contraseña debe tener al menos 8 caracteres.» / «La contraseña debe incluir al menos una mayúscula.» / «La contraseña debe incluir al menos un número.» |
| Repetir contraseña | Obligatoria, igual que la contraseña | «Este campo es obligatorio.» / «Las contraseñas no coinciden.» |
| Fecha de nacimiento | Obligatoria, no futura, edad mínima 14 años | «Este campo es obligatorio.» / «La fecha de nacimiento no puede ser futura.» / «Debes tener al menos 14 años para registrarte.» |
| Acepto las condiciones | Debe estar marcada | «Debes aceptar las condiciones para continuar.» |

**Contacto**

| Campo | Regla | Mensaje de error |
|---|---|---|
| Nombre | Obligatorio, de 3 a 40 caracteres | «Este campo es obligatorio.» / «El nombre debe tener al menos 3 caracteres.» |
| Correo electrónico | Obligatorio, formato `texto@texto.dominio` | «Este campo es obligatorio.» / «Escribe un correo válido, por ejemplo nombre@correo.com.» |
| Teléfono | Opcional; si se rellena, 9 cifras empezando por 6, 7, 8 o 9 (admite +34) | «Escribe un teléfono válido de 9 dígitos, por ejemplo 612345678.» |
| Teléfono con «Prefiero que me llaméis» | Si la casilla está marcada, el teléfono es obligatorio | «Indica un teléfono para que podamos llamarte.» |
| Motivo | Obligatorio | «Este campo es obligatorio.» |
| Mensaje | Obligatorio, de 20 a 500 caracteres (se leen de `minlength` y `maxlength`) | «Este campo es obligatorio.» / «El mensaje debe tener al menos 20 caracteres.» |

### Cómo funciona

- **`almacen.js`** es lo único que toca `localStorage`. Guarda dos colecciones, `usuarios` y `mensajes`, como listas en JSON, y ofrece `obtenerTodos`, `obtenerPorId`, `crear`, `actualizar` y `borrar`.
- **`validacion.js`** tiene funciones que reciben un valor y devuelven el mensaje de error o `null`, y una tabla de reglas por formulario (`reglasRegistro` y `reglasContacto`).
- **`ui.js`** aplica el mismo mecanismo a los dos formularios: valida al salir de un campo, al escribir una vez tocado y al enviar; muestra los errores junto al campo con `aria-invalid` y `aria-describedby`, y pone el foco en el primer campo con error.
- **`main.js`** une las piezas: al enviar un formulario válido guarda con `almacen.js` y vuelve a pintar la lista con `ui.js`, sin recargar la página.
- Los botones «Editar» y «Borrar» usan delegación de eventos: un solo listener en la lista lee `data-accion` y `data-id`. Borrar pide confirmación con `confirm()`.
- La contraseña no se guarda. La casilla se guarda como booleano y la fecha en formato ISO (`AAAA-MM-DD`).
- El nombre y el correo del último mensaje se guardan en dos cookies que caducan a los 30 días.

### Qué he hecho

- `almacen.js` como única puerta a `localStorage`.
- Validación compartida por los dos formularios, con una tabla de reglas para cada uno.
- Registro con alta, edición y borrado de usuarios.
- Contacto con regla cruzada (teléfono obligatorio si se pide llamada), contador de caracteres, lista de mensajes con borrado y cookie con nombre y correo.

### Qué falta

- Al editar un usuario hay que volver a escribir la contraseña, porque no se guarda (resuelto en el Hito 3).
- No se comprueba si ya existe un usuario con el mismo correo.
- Si se cambia la contraseña después de rellenar «Repetir contraseña», el error no aparece hasta volver a tocar ese campo o enviar el formulario.
- Los filtros y la ordenación del catálogo (piezas 18 a 20).

### Qué me ha costado más

Entender cómo se encadenan las funciones de validación: `validarFormulario` recorre los campos, `validarCampo` comprueba primero si el campo está vacío con `validarObligatorio` y después aplica la regla de la tabla, y el resultado sube hasta decidir si se guarda o no. También me costó entender cómo `main.js` le pasa a `ui.js` la función que se ejecuta al enviar.

## Hito 3: API falsa, búsqueda y sesión

### Qué he hecho

- `datos.js` ha desaparecido y los datos de `localStorage` también: todo está en `db.json` y se pide a json-server a través de `almacen.js`. La cookie de contacto sigue igual.
- `almacen.js` usa `fetch` con `async/await` para GET, POST, PUT y DELETE, comprueba `respuesta.ok` y lanza el error. `main.js` lo captura con `try/catch` y muestra el mensaje.
- Estados de «cargando», lista vacía y error en el catálogo, la ficha, los usuarios, los mensajes y al guardar o borrar.
- Buscador, filtro por tiempo y ordenación combinables y resueltos por el servidor con `URLSearchParams`.
- La ayuda del modal se carga de `ayuda.txt` con `response.text()`.
- Inicio de sesión simulado con usuario y correo, guardado en `sessionStorage`.

### 1. Datos asíncronos frente a datos en el código

**Ventajas:** los datos están en un solo sitio (`db.json`) y no dependen del navegador: si borro la caché o abro otro navegador, siguen ahí. Con un servidor real los verían todos los usuarios.

**Inconvenientes:** los datos tardan en llegar y la petición puede fallar. Con `datos.js` tenía los juegos al instante y nunca fallaban.

**Qué he cambiado:** las funciones que piden datos son ahora `async` y esperan con `await`; cada carga tiene un mensaje de «Cargando…» y un `try/catch` con su mensaje de error. Los formularios solo se vacían si el guardado ha ido bien (`iniciarFormulario` espera a que `alEnviar` devuelva `true`), así que si el servidor falla no se pierde lo escrito.

### 2. Por qué `fetch` con `async/await`

`XMLHttpRequest` es la forma antigua: hay que crear el objeto, escuchar eventos y leer el texto a mano. `fetch` devuelve una promesa y ya trae `.json()` y `.text()`. Entre `.then()` y `async/await` elegí lo segundo porque el código se lee de arriba abajo, como si fuera síncrono, y los errores se capturan con un `try/catch` normal. Por ejemplo, en `cargarCatalogo`:

```js
try {
  const juegos = await obtenerTodos("juegos", parametros);
  const generos = await obtenerTodos("generos");
  pintarListado(juegos, generos);
} catch {
  estado.textContent = "No se ha podido conectar con el servidor. Inténtalo más tarde.";
}
```

Con `.then()` serían dos `.then()` anidados o encadenados y un `.catch()` al final, más difícil de seguir.

### 3. Qué protege el inicio de sesión simulado

**No protege nada de verdad.** Solo cambia lo que se ve: sin sesión no aparecen «Editar» ni «Borrar», y con sesión solo en tu usuario. Pero cualquiera puede abrir la consola y hacer `fetch("http://localhost:3000/usuarios/1", { method: "DELETE" })`, porque json-server no comprueba quién hace la petición. También se puede escribir a mano en `sessionStorage` y «entrar» como otro usuario. Además, el nombre y el correo no son secretos.

**Qué haría falta en una app real:** contraseña guardada cifrada en el servidor, que sea el servidor quien compruebe el acceso y devuelva un token o cookie de sesión, y que cada petición de crear, editar o borrar se compruebe en el servidor, no en el navegador.

### 4. Una petición real comparada con la del fichero de texto

| | Acceso (buscar usuario) | Enviar mensaje | Ayuda |
|---|---|---|---|
| Petición | `GET http://localhost:3000/usuarios?usuario=alex&correo=alex%40ejemplo.com` | `POST http://localhost:3000/mensajes` | `GET ayuda.txt` |
| URL | Los criterios de búsqueda, montados con `URLSearchParams` (la `@` viaja como `%40`) | Solo la colección | Solo la ruta del fichero |
| Cuerpo | Ninguno | El mensaje en JSON con `JSON.stringify` y cabecera `Content-Type: application/json` | Ninguno |
| Respuesta | JSON: una lista, vacía si no hay coincidencia → `respuesta.json()` | JSON: el mensaje con el `id` que genera json-server | Texto plano → `respuesta.text()` |

La diferencia es que lo que busco va en la URL, lo que guardo va en el cuerpo, y la respuesta del texto no se convierte en objeto: se pinta tal cual.

### Qué falta

- El botón «Reintentar» cuando falla la carga.
- Los filtros de modo, jugadores, plataforma y género del catálogo.
- Si editas tu propio nombre de usuario, la cabecera sigue mostrando el anterior hasta volver a entrar.
- Las preferencias y la recomendación (piezas 6 a 15).

### Qué me ha costado más

Entender que `fetch` no da error con un 404 y que el error lo tengo que lanzar yo, y separar bien qué hace cada archivo: `almacen.js` solo habla con el servidor, `ui.js` solo toca la página y `main.js` une los dos y decide qué mensaje mostrar.

## Nota sobre los datos

Los datos de los juegos (precios, plataformas, duración y valoraciones) son ilustrativos y orientativos, creados para este proyecto académico. No son datos oficiales de las tiendas.
