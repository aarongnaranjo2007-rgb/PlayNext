import { esDemoPublica, crear, obtenerTodos, borrar } from "../almacen.js";
import {
  iniciarFormulario,
  iniciarContador,
  leerMensaje,
  pintarMensajes,
  recordarContacto,
  rellenarContacto,
  iniciarLista,
  confirmarBorrado,
} from "../ui.js";
import { reglasContacto } from "../validacion.js";

function desactivarFormulario(formulario) {
  if (!formulario) {
    return;
  }
  for (const control of formulario.elements) {
    control.disabled = true;
  }
  const aviso = formulario.querySelector(".alert");
  aviso.className = "alert";
  aviso.setAttribute("role", "status");
  aviso.textContent =
    "Este formulario se puede probar con la API local. La demo pública es de solo lectura.";
}

async function cargarMensajes() {
  const estado = document.querySelector("#estado-mensajes");
  if (!estado || esDemoPublica) {
    return;
  }

  estado.textContent = "Cargando mensajes…";
  try {
    const mensajes = await obtenerTodos("mensajes");
    const motivos = await obtenerTodos("motivos");
    if (!document.querySelector("#lista-mensajes")) {
      return;
    }
    pintarMensajes(mensajes, motivos);
    estado.textContent = "";
  } catch {
    if (document.querySelector("#estado-mensajes")) {
      estado.textContent =
        "No se ha podido conectar con el servidor. Inténtalo más tarde.";
    }
  }
}

export const vistaContacto = {
  titulo: "Contacto",

  render() {
    return `
      <section class="form-page o-container">
        <h1 class="form-page__title">Contacto</h1>

        <form class="form" id="form-contacto" novalidate>
          <fieldset class="form__group">
            <legend class="form__legend">Tu consulta</legend>
            <ul class="form__fields" role="list">
              <li class="field">
                <label class="field__label" for="nombre">Nombre</label>
                <input class="input" type="text" id="nombre" name="nombre" required maxlength="40" aria-describedby="error-nombre">
                <p class="field__error" id="error-nombre"></p>
              </li>
              <li class="field">
                <label class="field__label" for="email">Correo electrónico</label>
                <input class="input" type="email" id="email" name="email" required aria-describedby="error-email">
                <p class="field__error" id="error-email"></p>
              </li>
              <li class="field">
                <label class="field__label" for="telefono">Teléfono (opcional)</label>
                <input class="input" type="tel" id="telefono" name="telefono" aria-describedby="error-telefono">
                <p class="field__error" id="error-telefono"></p>
              </li>
              <li class="field">
                <label class="field__label" for="motivo">Motivo</label>
                <select class="input" id="motivo" name="motivo" required aria-describedby="error-motivo">
                  <option value="">Elige un motivo</option>
                  <option value="proponer-juego">Proponer un juego</option>
                  <option value="error-datos">Error en los datos de un juego</option>
                  <option value="sugerencia">Sugerencia de mejora</option>
                  <option value="otro">Otro</option>
                </select>
                <p class="field__error" id="error-motivo"></p>
              </li>
              <li class="field field--checkbox">
                <input class="field__checkbox" type="checkbox" id="llamar" name="llamar">
                <label class="field__label" for="llamar">Prefiero que me llaméis</label>
              </li>
              <li class="field">
                <label class="field__label" for="mensaje">Mensaje</label>
                <textarea class="input" id="mensaje" name="mensaje" required minlength="20" maxlength="500" rows="5" aria-describedby="error-mensaje"></textarea>
                <span class="field__hint" id="contador-mensaje">0 / 500</span>
                <p class="field__error" id="error-mensaje"></p>
              </li>
            </ul>
          </fieldset>

          <p class="alert alert--error" id="error-guardar-mensaje" role="alert"></p>
          <p class="form__actions">
            <button class="button button--primary" type="submit">Enviar</button>
          </p>
        </form>

        <section class="records">
          <h2>Mensajes enviados</h2>
          <p class="alert" id="estado-mensajes" role="status"></p>
          <ul class="records__list" role="list" id="lista-mensajes"></ul>
        </section>
      </section>
    `;
  },

  async iniciar() {
    const formulario = document.querySelector("#form-contacto");
    if (esDemoPublica) {
      desactivarFormulario(formulario);
      return;
    }

    iniciarContador("mensaje", "contador-mensaje");
    rellenarContacto();

    iniciarFormulario("form-contacto", reglasContacto, async (form) => {
      const aviso = document.querySelector("#error-guardar-mensaje");
      aviso.textContent = "";
      try {
        await crear("mensajes", leerMensaje(form));
        recordarContacto(form);
        cargarMensajes();
        return true;
      } catch {
        aviso.textContent =
          "No se ha podido enviar el mensaje. Inténtalo más tarde.";
        return false;
      }
    });

    iniciarLista("lista-mensajes", async (accion, id) => {
      if (
        accion === "borrar" &&
        confirmarBorrado("¿Seguro que quieres borrar este mensaje?")
      ) {
        try {
          await borrar("mensajes", id);
          cargarMensajes();
        } catch {
          const estado = document.querySelector("#estado-mensajes");
          if (estado) {
            estado.textContent =
              "No se ha podido borrar el mensaje. Inténtalo más tarde.";
          }
        }
      }
    });

    await cargarMensajes();
  },
};
