# Decisiones

## 2026-12-14 - Hito 4: SPA con Hash Router (trozo 1)

- Trozo: arquitectura inicial de SPA en PlayNext.
- Decisión de la persona: usar un Hash Router con clase `Router` propia.
- Motivo dado por la persona: sencillez y compatibilidad con GitHub Pages.
- Ayuda de la IA: implementó la estructura base (`index.html` como shell, `js/router.js`, `js/app.js`, vista Inicio y 404) siguiendo la decisión.
- Consecuencia: la navegación puede sincronizarse por hash sin configuración de servidor; queda preparada la migración del resto de vistas.
- Nota de orientación a objetos (reconocida por la persona): `Router` es la clase; `new Router(...)` crea la instancia; esa instancia guarda la tabla de rutas y tiene métodos para resolver y cargar la vista.

## 2026-12-14 - Hito 4: migración de vistas a la SPA (trozo 2)

- Trozo: migración de catálogo, ficha, registro, contacto, acceso, preferencias y recomendación.
- Decisión de la persona: extender a todas las vistas el patrón usado en Inicio (`render()` / `iniciar()`), separando cada vista en `js/vistas/`.
- Motivo dado por la persona: quería poder leer todas las vistas de la misma manera. Con `render()` sabe dónde está el HTML de la pantalla y con `iniciar()`, cuando hace falta, sabe dónde se conectan los eventos o se cargan los datos. Como Inicio ya seguía ese patrón y lo entendía, pidió reutilizarlo para que el resto del código le resultara más fácil de seguir y defender.
- Ayuda de la IA: migró la maquetación/lógica existente a módulos de vista, conectó rutas en `app.js`, adaptó enlaces dinámicos a `#/juego/:id`, centralizó sesión en `js/sesion.js` y añadió guardas DOM para evitar pintar respuestas async en vistas desmontadas.
- Consecuencia: todas las vistas quedan integradas en la SPA con una estructura homogénea; preferencias/recomendación quedan migradas en maquetación y su lógica funcional queda para el siguiente trozo.
- Evidencia: `npm run lint` OK. Pruebas API/json-server OK (login consulta usuario existente/vacío; CRUD usuarios POST/PUT/GET/DELETE; CRUD mensajes POST/DELETE). Pendiente: comprobación manual completa en navegador de navegación (clicks, recarga, Atrás, URL visible) y formularios/UI.
## 2026-12-14 - Hito 4: criterio y flujo Preferencias → Recomendación (trozo 3)

- Trozo: flujo funcional Preferencias → Recomendación dentro de la SPA.
- Decisión de la persona: marcar varios géneros significa que le vale cualquiera de ellos; el juego debe coincidir con al menos uno de los géneros marcados. Para plataformas aplicó la misma regla: si marca PC y Xbox, le sirve un juego disponible en cualquiera de las dos. El juego debe cumplir también los demás filtros que haya seleccionado.
- Motivo dado por la persona: los valores marcados son opciones que le apetecen/dispone; exigir todos dejaría fuera juegos válidos del catálogo actual. Si el motivo de la recomendación menciona el género, debe mostrar el que coincide de verdad.
- Ayuda de la IA: contrastó la opción con el catálogo actual, propuso el plan por trozos y lo implementó tras aprobación.
- Consecuencia: los filtros multiselección (género y plataforma) son inclusivos (OR); tiempo y modo exigen coincidencia cuando están marcados. La selección se guarda en memoria (`js/estado.js`) mientras la SPA está abierta. Si se entra a `#/recomendacion` sin preferencias en memoria, se mantiene la ruta y se muestra enlace a Preferencias; si hay selección pero no hay coincidencias, se muestra un mensaje distinto.
- Evidencia: `npm run lint` OK. Comprobación de lógica con Node sobre `db.json`: caso `solo, corta, [pc,xbox], [estrategia,rol]` → `['into-the-breach']`; caso `grupo, corta, [pc], [rol]` → `[]`. Pendiente: comprobación manual completa en navegador (flujo UI, click a ficha, recarga/directo en `#/recomendacion`, memoria durante navegación SPA, responsive).
- Decisión adicional (sub-trozo "Probar con otro juego"): recordar en memoria los juegos mostrados para que «Probar con otro juego» siempre ofrezca uno distinto dentro de la misma búsqueda. Al agotarse, se conserva el último juego visible y se desactiva el botón. El historial se reinicia solo al enviar una nueva búsqueda desde Preferencias.


## 2026-12-14 - Hito 4: cierre de Preferencias y filtros de Catálogo

- Trozo: completar Preferencias y filtros del catálogo dentro de la SPA.
- Decisión de la persona (Preferencias): para recomendar un juego son obligatorios modo, tiempo, al menos una plataforma y al menos un género. Si falta algo, se muestra un aviso junto al campo y se permanece en Preferencias.
- Decisión de la persona (jugadores): en grupo, el número de jugadores aparece, es obligatorio y debe ser un entero entre 2 y 8; si se introduce un valor no válido (p. ej. `2,5`), se avisa y se queda en Preferencias. En solo, cuenta como 1 jugador y el campo queda oculto. La compatibilidad exige `jugadoresMin <= n <= jugadoresMax`.
- Decisión de la persona (Inicio/Modificar filtros): los botones de Inicio preseleccionan modo por URL (`#/preferencias?modo=solo` y `#/preferencias?modo=grupo`), aunque hubiera otra selección previa. Al volver con «Modificar mis filtros», se restauran las opciones de la última búsqueda.
- Decisión de la persona (Catálogo): modo, jugadores, plataforma y género se combinan con búsqueda y tiempo. Plataforma/género/modo funcionan por coincidencia múltiple (OR). El número de jugadores en catálogo es opcional: si es entero de 1 a 8 filtra por rango; si está vacío o no es válido, se ignora y se aplican los demás filtros. Si se marca grupo y se indica número, deben cumplirse ambos; si solo se indica número, filtra por rango.
- Ayuda de la IA: implementó los cambios en vistas/estado/filtro tras aprobación del plan.
- Consecuencia: Preferencias valida y guarda la selección en memoria; Recomendación y Catálogo aplican criterios compatibles (OR en multiselección y rango de jugadores). La guarda de respuestas obsoletas del catálogo se hizo en `catalogo.js` para que una búsqueda anterior no pise lista, contador ni aviso.
- Probado: `npm run lint` OK. Comprobación lógica con Node sobre `db.json`: recomendación `grupo,4,corta,PC,cooperativo` → `helldivers-2, overcooked-2`; `grupo,5,...` → sin resultados; Into the Breach sigue compatible (`solo,1,corta,[pc,xbox],[estrategia,rol]`); catálogo combinado `grupo+4+PC+cooperativo+corta` → 2 resultados; `grupo+5+...` → 0; `2,5` ignorado en catálogo mantiene los demás filtros; solo número `4` sin modo filtra por rango.
- Pendiente de comprobación manual en navegador: preselección desde Inicio, mostrar/ocultar jugadores, validaciones visibles, restauración al volver, combinar/limpiar filtros, escritura rápida en buscador, contador/avisos y responsive.

## 2026-12-14 - Hito 4: Mi cuenta y protección de rutas

- Trozo: cerrar protección de rutas y separar gestión de cuenta.
- Decisión de la persona: dejar Registro abierto para alta y listado; mover editar/borrar del usuario propio a `#/mi-cuenta`. El enlace “Mi cuenta” aparece cuando hay sesión. Si se abre `#/mi-cuenta` sin sesión o se cierra sesión desde ahí, redirige a Acceso. Al editar se mantienen los datos sin volver a meter la contraseña. Al guardar/borrar se usa el ID de la sesión activa. Para probar borrado se usa una cuenta de prueba.
- Decisión de la persona (cierre): ficha desde recomendación vuelve a `#/recomendacion` con `?desde=recomendacion`; desde catálogo vuelve a `#/catalogo`. La pieza 12 (enlace real a tienda) queda pendiente porque no hay URLs reales en los datos. Se retiran los 7 HTML antiguos de la app y se conserva `componentes.html` como página independiente.
- Ayuda de la IA: implementó la vista Mi cuenta, la guarda de ruta y los ajustes de cierre tras aprobación.
- Consecuencia: `#/mi-cuenta` queda protegida con `requiereSesion: true`; Registro queda para alta/listado; Mi cuenta gestiona la cuenta propia con ID de sesión.
- Probado: `npm run lint` OK. Comprobación por código: `#/mi-cuenta` registrada con `requiereSesion: true`; router redirige a `#/acceso` sin sesión; guardar/editar/borrar en Mi cuenta usan `sesion.id`; cerrar sesión/borrar dispara `sesion-actualizada` y recarga de ruta; ficha usa `desde=recomendacion` para volver a recomendación.
- Pendiente de comprobación manual en navegador: abrir `#/mi-cuenta` sin sesión; login con cuenta de prueba; editar sin contraseña; cerrar sesión en Mi cuenta; borrar cuenta de prueba; Registro (alta/listado); Contacto (envío, lista y cookie de nombre/correo); vuelta ficha→recomendación y ficha→catálogo; navegación/recarga/Atrás/Adelante; responsive.
