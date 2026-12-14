import {
  esDemoPublica,
  crear,
  obtenerTodos,
  obtenerPorId,
  actualizar,
  borrar,
} from "../almacen.js";
import {
  iniciarFormulario,
  leerUsuario,
  pintarUsuarios,
  iniciarCancelar,
  iniciarLista,
  confirmarBorrado,
  rellenarUsuario,
  vaciarSiEditando,
} from "../ui.js";
import { reglasRegistro } from "../validacion.js";
import { leerSesion, borrarSesion } from "../sesion.js";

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

async function cargarUsuarios() {
  const estado = document.querySelector("#estado-usuarios");
  if (!estado || esDemoPublica) {
    return;
  }

  estado.textContent = "Cargando usuarios…";
  try {
    const usuarios = await obtenerTodos("usuarios");
    if (!document.querySelector("#lista-usuarios")) {
      return;
    }
    const sesion = leerSesion();
    pintarUsuarios(usuarios, sesion === null ? null : sesion.id);
    estado.textContent = "";
  } catch {
    if (document.querySelector("#estado-usuarios")) {
      estado.textContent =
        "No se ha podido conectar con el servidor. Inténtalo más tarde.";
    }
  }
}

export const vistaRegistro = {
  titulo: "Registro",

  render() {
    return `
      <section class="form-page o-container">
        <h1 class="form-page__title">Registro</h1>
        <form class="form" id="form-registro" novalidate>
          <input type="hidden" name="id" id="usuario-id">

          <fieldset class="form__group">
            <legend class="form__legend">Datos de la cuenta</legend>
            <ul class="form__fields" role="list">
              <li class="field">
                <label class="field__label" for="usuario">Nombre de usuario</label>
                <input class="input" type="text" id="usuario" name="usuario" required maxlength="20" aria-describedby="error-usuario">
                <p class="field__error" id="error-usuario"></p>
              </li>
              <li class="field">
                <label class="field__label" for="correo">Correo electrónico</label>
                <input class="input" type="email" id="correo" name="correo" required aria-describedby="error-correo">
                <p class="field__error" id="error-correo"></p>
              </li>
              <li class="field">
                <label class="field__label" for="password">Contraseña</label>
                <input class="input" type="password" id="password" name="password" required aria-describedby="error-password">
                <p class="field__error" id="error-password"></p>
              </li>
              <li class="field">
                <label class="field__label" for="repetir">Repetir contraseña</label>
                <input class="input" type="password" id="repetir" name="repetir" required aria-describedby="error-repetir">
                <p class="field__error" id="error-repetir"></p>
              </li>
              <li class="field">
                <label class="field__label" for="nacimiento">Fecha de nacimiento</label>
                <input class="input" type="date" id="nacimiento" name="nacimiento" required aria-describedby="error-nacimiento">
                <p class="field__error" id="error-nacimiento"></p>
              </li>
              <li class="field field--checkbox">
                <input class="field__checkbox" type="checkbox" id="acepto" name="acepto" required aria-describedby="error-acepto">
                <label class="field__label" for="acepto">Acepto las condiciones</label>
                <p class="field__error" id="error-acepto"></p>
              </li>
            </ul>
          </fieldset>
          <p class="alert alert--error" id="error-guardar-usuario" role="alert"></p>
          <p class="form__actions">
            <button class="button button--primary" type="submit">Guardar</button>
            <button class="button button--secondary" type="button" id="cancelar">Cancelar</button>
          </p>
        </form>

        <section class="records">
          <h2>Usuarios</h2>
          <p class="alert" id="estado-usuarios" role="status"></p>
          <ul class="records__list" role="list" id="lista-usuarios"></ul>
        </section>
      </section>
    `;
  },

  async iniciar() {
    const formulario = document.querySelector("#form-registro");
    if (esDemoPublica) {
      desactivarFormulario(formulario);
      return;
    }

    iniciarFormulario("form-registro", reglasRegistro, async (form) => {
      const aviso = document.querySelector("#error-guardar-usuario");
      aviso.textContent = "";
      const usuario = leerUsuario(form);
      try {
        if (usuario.id) {
          await actualizar("usuarios", usuario.id, usuario);
        } else {
          await crear("usuarios", usuario);
        }
        cargarUsuarios();
        return true;
      } catch {
        aviso.textContent =
          "No se ha podido guardar el usuario. Inténtalo más tarde.";
        return false;
      }
    });

    iniciarCancelar("form-registro", "cancelar");

    iniciarLista("lista-usuarios", async (accion, id) => {
      const sesion = leerSesion();
      if (sesion === null || String(sesion.id) !== id) {
        return;
      }
      const estado = document.querySelector("#estado-usuarios");
      if (accion === "editar") {
        try {
          const usuario = await obtenerPorId("usuarios", id);
          if (document.querySelector("#form-registro")) {
            rellenarUsuario(usuario);
          }
        } catch {
          if (estado) {
            estado.textContent =
              "No se ha podido cargar el usuario. Inténtalo más tarde.";
          }
        }
      }
      if (
        accion === "borrar" &&
        confirmarBorrado("¿Seguro que quieres borrar este usuario?")
      ) {
        try {
          await borrar("usuarios", id);
          vaciarSiEditando("form-registro", String(id));
          borrarSesion();
          window.dispatchEvent(new Event("sesion-actualizada"));
        } catch {
          if (estado) {
            estado.textContent =
              "No se ha podido borrar el usuario. Inténtalo más tarde.";
          }
        }
      }
    });

    await cargarUsuarios();
  },
};
