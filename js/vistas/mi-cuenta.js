import { esDemoPublica, obtenerPorId, actualizar, borrar } from "../almacen.js";
import {
  iniciarFormulario,
  leerUsuario,
  confirmarBorrado,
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

function ponerModoEdicion(formulario, editando) {
  const campos = formulario.elements;
  if (!campos.password) {
    return;
  }
  for (const campo of [campos.password, campos.repetir]) {
    campo.required = !editando;
    campo.closest("li").hidden = editando;
  }
}

function rellenarMiCuenta(usuario) {
  const formulario = document.querySelector("#form-mi-cuenta");
  if (!formulario) {
    return;
  }
  const campos = formulario.elements;
  ponerModoEdicion(formulario, true);
  campos.id.value = usuario.id;
  campos.usuario.value = usuario.usuario;
  campos.correo.value = usuario.correo;
  campos.nacimiento.value = usuario.nacimiento;
  campos.acepto.checked = usuario.acepto;
  campos.usuario.focus();
}

function pintarCuenta(usuario) {
  const zona = document.querySelector("#datos-cuenta");
  if (!zona) {
    return;
  }
  zona.textContent = "";

  const datos = document.createElement("p");
  datos.textContent =
    usuario.usuario + " · " + usuario.correo + " · " + usuario.nacimiento;

  const acciones = document.createElement("p");
  acciones.className = "form__actions";

  const editar = document.createElement("button");
  editar.type = "button";
  editar.className = "button button--secondary";
  editar.dataset.accion = "editar";
  editar.textContent = "Editar";

  const borrarBoton = document.createElement("button");
  borrarBoton.type = "button";
  borrarBoton.className = "button button--secondary";
  borrarBoton.dataset.accion = "borrar";
  borrarBoton.textContent = "Borrar";

  acciones.append(editar, borrarBoton);
  zona.append(datos, acciones);
}

export const vistaMiCuenta = {
  titulo: "Mi cuenta",

  render() {
    return `
      <section class="form-page o-container">
        <h1 class="form-page__title">Mi cuenta</h1>

        <section class="records">
          <h2>Mis datos</h2>
          <p class="alert" id="estado-cuenta" role="status"></p>
          <div id="datos-cuenta"></div>
        </section>

        <form class="form" id="form-mi-cuenta" novalidate>
          <input type="hidden" name="id" id="usuario-id">

          <fieldset class="form__group">
            <legend class="form__legend">Editar mis datos</legend>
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
            <button class="button button--primary" type="submit">Guardar cambios</button>
            <button class="button button--secondary" type="button" id="cancelar">Cancelar</button>
          </p>
        </form>
      </section>
    `;
  },

  async iniciar() {
    const formulario = document.querySelector("#form-mi-cuenta");
    const estado = document.querySelector("#estado-cuenta");
    const zona = document.querySelector("#datos-cuenta");
    if (!formulario || !estado || !zona) {
      return;
    }

    if (esDemoPublica) {
      desactivarFormulario(formulario);
      return;
    }

    const sesion = leerSesion();
    if (!sesion) {
      estado.textContent = "No hay sesión activa.";
      return;
    }

    async function cargarCuenta() {
      estado.textContent = "Cargando tus datos.";
      try {
        const usuario = await obtenerPorId("usuarios", sesion.id);
        if (!document.querySelector("#datos-cuenta")) {
          return;
        }
        pintarCuenta(usuario);
        estado.textContent = "";
        return usuario;
      } catch {
        if (document.querySelector("#estado-cuenta")) {
          estado.textContent =
            "No se ha podido cargar tu cuenta. Inténtalo más tarde.";
        }
        return null;
      }
    }

    let usuarioActual = await cargarCuenta();
    if (usuarioActual) {
      rellenarMiCuenta(usuarioActual);
    }

    iniciarFormulario("form-mi-cuenta", reglasRegistro, async (form) => {
      const aviso = document.querySelector("#error-guardar-usuario");
      aviso.textContent = "";
      const sesionActiva = leerSesion();
      if (!sesionActiva) {
        aviso.textContent = "No hay sesión activa.";
        return false;
      }
      const usuario = leerUsuario(form);
      try {
        await actualizar("usuarios", sesionActiva.id, {
          ...usuario,
          id: sesionActiva.id,
        });
        usuarioActual = await cargarCuenta();
        if (usuarioActual) {
          setTimeout(() => rellenarMiCuenta(usuarioActual), 0);
        }
        return true;
      } catch {
        aviso.textContent =
          "No se ha podido guardar el usuario. Inténtalo más tarde.";
        return false;
      }
    });

    const botonCancelar = document.querySelector("#cancelar");
    if (botonCancelar) {
      botonCancelar.addEventListener("click", () => {
        const aviso = document.querySelector("#error-guardar-usuario");
        if (aviso) {
          aviso.textContent = "";
        }
        for (const campo of formulario.elements) {
          if (campo.id) {
            const error = document.querySelector("#error-" + campo.id);
            if (error) {
              error.textContent = "";
            }
          }
          delete campo.dataset.tocado;
          campo.removeAttribute("aria-invalid");
        }
        if (usuarioActual) {
          rellenarMiCuenta(usuarioActual);
        }
      });
    }

    zona.addEventListener("click", async (evento) => {
      const boton = evento.target.closest("button[data-accion]");
      if (!boton) {
        return;
      }

      if (boton.dataset.accion === "editar") {
        if (!usuarioActual) {
          usuarioActual = await cargarCuenta();
        }
        if (usuarioActual && document.querySelector("#form-mi-cuenta")) {
          rellenarMiCuenta(usuarioActual);
        }
      }

      if (
        boton.dataset.accion === "borrar" &&
        confirmarBorrado("¿Seguro que quieres borrar tu cuenta?")
      ) {
        try {
          await borrar("usuarios", sesion.id);
          borrarSesion();
          window.dispatchEvent(new Event("sesion-actualizada"));
        } catch {
          estado.textContent =
            "No se ha podido borrar la cuenta. Inténtalo más tarde.";
        }
      }
    });
  },
};
