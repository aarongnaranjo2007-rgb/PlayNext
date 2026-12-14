import { guardarPreferencias, leerPreferencias } from "../estado.js";

function leerFormulario(formulario) {
  const datos = new FormData(formulario);
  return {
    modo: datos.get("modo") || "",
    tiempo: datos.get("tiempo") || "",
    plataformas: datos.getAll("plataforma"),
    generos: datos.getAll("genero"),
    jugadores: datos.get("jugadores") || "",
  };
}

function marcarRadio(formulario, nombre, valor) {
  const inputs = formulario.querySelectorAll(`input[name="${nombre}"]`);
  for (const input of inputs) {
    input.checked = input.value === valor;
  }
}

function marcarCheckboxes(formulario, nombre, valores) {
  const inputs = formulario.querySelectorAll(`input[name="${nombre}"]`);
  for (const input of inputs) {
    input.checked = valores.includes(input.value);
  }
}

function mostrarCampoJugadores(formulario, visible) {
  const campo = formulario.querySelector("#campo-jugadores");
  const input = formulario.querySelector("#jugadores");
  if (!campo || !input) {
    return;
  }

  campo.hidden = !visible;
  input.disabled = !visible;
  if (!visible) {
    input.value = "";
  }
}

function limpiarErrores(formulario) {
  const errores = formulario.querySelectorAll("[data-error]");
  for (const error of errores) {
    error.textContent = "";
  }
}

function mostrarError(formulario, nombre, mensaje) {
  const error = formulario.querySelector(`[data-error="${nombre}"]`);
  if (error) {
    error.textContent = mensaje;
  }
}

function validar(seleccion) {
  const errores = {};

  if (!seleccion.modo) {
    errores.modo = "Elige si vas a jugar solo o en grupo.";
  }

  if (!seleccion.tiempo) {
    errores.tiempo = "Elige el tiempo disponible.";
  }

  if (seleccion.plataformas.length === 0) {
    errores.plataforma = "Elige al menos una plataforma.";
  }

  if (seleccion.generos.length === 0) {
    errores.genero = "Elige al menos un género.";
  }

  if (seleccion.modo === "grupo") {
    const valor = seleccion.jugadores.trim();
    const numero = Number(valor);
    if (!valor) {
      errores.jugadores = "Indica cuántas personas vais a jugar.";
    } else if (!Number.isInteger(numero) || numero < 2 || numero > 8) {
      errores.jugadores = "Indica un número entero entre 2 y 8.";
    }
  }

  return errores;
}

function restaurarFormulario(formulario, seleccion) {
  marcarRadio(formulario, "modo", seleccion.modo || "");
  marcarRadio(formulario, "tiempo", seleccion.tiempo || "");
  marcarCheckboxes(formulario, "plataforma", seleccion.plataformas || []);
  marcarCheckboxes(formulario, "genero", seleccion.generos || []);

  const inputJugadores = formulario.querySelector("#jugadores");
  if (inputJugadores) {
    inputJugadores.value = seleccion.jugadores || "";
  }

  mostrarCampoJugadores(formulario, seleccion.modo === "grupo");
}

export const vistaPreferencias = {
  titulo: "Preferencias",

  render() {
    return `
      <section class="preferences-page o-container o-stack">
        <h1>Tus preferencias</h1>
        <form class="preferences" id="form-preferencias" novalidate>
          <fieldset class="preferences__mode">
            <legend class="u-visually-hidden">Modo de juego</legend>
            <label class="preferences__option"><input type="radio" name="modo" value="solo">Jugar solo</label>
            <label class="preferences__option"><input type="radio" name="modo" value="grupo">Jugar en grupo</label>
          </fieldset>
          <p class="field__error" data-error="modo" role="status" aria-live="polite"></p>

          <div class="preferences__group" id="campo-jugadores" hidden>
            <div class="field">
              <label class="field__label" for="jugadores">Número de jugadores</label>
              <input class="input" id="jugadores" name="jugadores" type="number" min="2" max="8" step="1" inputmode="numeric" placeholder="Entre 2 y 8" disabled>
              <p class="field__error" data-error="jugadores" role="status" aria-live="polite"></p>
            </div>
          </div>

          <section class="preferences__group">
            <h2 class="preferences__heading">Tiempo y plataforma</h2>
            <fieldset class="preferences__field">
              <legend class="preferences__legend">Tiempo disponible</legend>
              <ul class="preferences__chips" role="list">
                <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" value="corta">&lt; 45 min</label></li>
                <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" value="media">1-2 horas</label></li>
                <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" value="larga">+ 2 horas</label></li>
              </ul>
              <p class="field__error" data-error="tiempo" role="status" aria-live="polite"></p>
            </fieldset>
            <fieldset class="preferences__field">
              <legend class="preferences__legend">Plataforma</legend>
              <ul class="preferences__chips" role="list">
                <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" value="pc">PC</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" value="playstation">PlayStation</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" value="xbox">Xbox</label></li>
              </ul>
              <p class="field__error" data-error="plataforma" role="status" aria-live="polite"></p>
            </fieldset>
          </section>

          <section class="preferences__group">
            <h2 class="preferences__heading">Géneros</h2>
            <fieldset class="preferences__field">
              <legend class="preferences__legend">Género o estilo preferido</legend>
              <ul class="preferences__chips" role="list">
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="accion">Acción</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="roguelike">Roguelike</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="cooperativo">Cooperativo</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="estrategia">Estrategia</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="rol">Rol/RPG</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="fps">FPS</label></li>
              </ul>
              <p class="field__error" data-error="genero" role="status" aria-live="polite"></p>
            </fieldset>
          </section>

          <p class="preferences__actions">
            <button class="button button--primary" type="submit">Ver recomendación</button>
            <button class="preferences__reset" type="reset">Restablecer filtros</button>
            <a class="button button--secondary" href="#/">Cancelar</a>
          </p>
        </form>
      </section>
    `;
  },

  iniciar({ navegar, consulta }) {
    const formulario = document.querySelector("#form-preferencias");
    if (!formulario) {
      return;
    }

    const guardada = leerPreferencias();
    if (guardada) {
      restaurarFormulario(formulario, guardada);
    }

    const modoConsulta = consulta ? consulta.get("modo") : "";
    if (modoConsulta === "solo" || modoConsulta === "grupo") {
      marcarRadio(formulario, "modo", modoConsulta);
      mostrarCampoJugadores(formulario, modoConsulta === "grupo");
      if (modoConsulta === "solo") {
        const inputJugadores = formulario.querySelector("#jugadores");
        if (inputJugadores) {
          inputJugadores.value = "";
        }
      }
    }

    formulario.addEventListener("change", (evento) => {
      if (evento.target.name === "modo") {
        mostrarCampoJugadores(formulario, evento.target.value === "grupo");
      }
    });

    formulario.addEventListener("reset", () => {
      setTimeout(() => {
        limpiarErrores(formulario);
        mostrarCampoJugadores(formulario, false);
      }, 0);
    });

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      limpiarErrores(formulario);

      const seleccion = leerFormulario(formulario);
      const errores = validar(seleccion);
      const camposConError = Object.keys(errores);

      if (camposConError.length > 0) {
        for (const campo of camposConError) {
          mostrarError(formulario, campo, errores[campo]);
        }
        return;
      }

      const jugadores =
        seleccion.modo === "grupo" ? Number(seleccion.jugadores) : 1;

      guardarPreferencias({
        modo: seleccion.modo,
        tiempo: seleccion.tiempo,
        plataformas: seleccion.plataformas,
        generos: seleccion.generos,
        jugadores,
      });

      navegar("#/recomendacion");
    });
  },
};

