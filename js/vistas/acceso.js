import { esDemoPublica, obtenerTodos } from "../almacen.js";
import { iniciarFormulario } from "../ui.js";
import { reglasAcceso } from "../validacion.js";
import { guardarSesion } from "../sesion.js";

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

export const vistaAcceso = {
  titulo: "Acceder",

  render() {
    return `
      <section class="form-page form-page--single o-container o-stack">
        <h1>Acceder</h1>
        <form class="form" id="form-acceso" novalidate>
          <fieldset class="form__group">
            <legend class="form__legend">Tus datos</legend>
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
            </ul>
          </fieldset>
          <p class="alert alert--error" id="error-acceso" role="alert"></p>
          <p class="form__actions">
            <button class="button button--primary" type="submit">Entrar</button>
          </p>
        </form>
        <p>¿No tienes cuenta? <a href="#/registro">Regístrate</a></p>
      </section>
    `;
  },

  iniciar() {
    const formulario = document.querySelector("#form-acceso");
    if (esDemoPublica) {
      desactivarFormulario(formulario);
      return;
    }

    iniciarFormulario("form-acceso", reglasAcceso, async (form) => {
      const aviso = document.querySelector("#error-acceso");
      aviso.className = "alert alert--error";
      aviso.setAttribute("role", "alert");
      aviso.textContent = "";
      try {
        const parametros = new URLSearchParams();
        parametros.set("usuario", form.elements.usuario.value.trim());
        parametros.set("correo", form.elements.correo.value.trim());
        const encontrados = await obtenerTodos("usuarios", parametros);
        if (encontrados.length === 0) {
          aviso.textContent = "Usuario o correo incorrectos.";
          return false;
        }
        guardarSesion({
          id: encontrados[0].id,
          usuario: encontrados[0].usuario,
        });
        window.dispatchEvent(
          new CustomEvent("sesion-actualizada", { detail: { recargar: false } }),
        );
        aviso.className = "alert alert--success";
        aviso.setAttribute("role", "status");
        aviso.textContent = "Sesión iniciada como " + encontrados[0].usuario + ".";
        return true;
      } catch {
        aviso.textContent =
          "No se ha podido conectar con el servidor. Inténtalo de nuevo.";
        return false;
      }
    });
  },
};
