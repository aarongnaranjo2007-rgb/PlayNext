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
