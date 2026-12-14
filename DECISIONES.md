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
