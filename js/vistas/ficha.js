import { obtenerPorId, obtenerTodos } from "../almacen.js";
import { pintarFicha, pintarParecidos } from "../ui.js";

async function cargarFicha(id) {
  const estado = document.querySelector("#estado-ficha");
  const ficha = document.querySelector("#ficha");
  if (!estado || !ficha) {
    return;
  }

  if (!id) {
    estado.textContent = "No se ha indicado ningún juego.";
    ficha.textContent = "";
    return;
  }

  estado.textContent = "Cargando ficha...";

  try {
    const juego = await obtenerPorId("juegos", id);
    const generos = await obtenerTodos("generos");
    const juegos = await obtenerTodos("juegos");
    if (!document.querySelector("#ficha")) {
      return;
    }
    pintarFicha(juego, generos);
    pintarParecidos(juego, juegos, generos);
    estado.textContent = "";
  } catch {
    if (document.querySelector("#estado-ficha")) {
      estado.textContent =
        "No se ha podido conectar con el servidor. Inténtalo más tarde.";
    }
  }
}

export const vistaFicha = {
  titulo: "Ficha del juego",

  render({ consulta }) {
    const desdeRecomendacion = consulta && consulta.get("desde") === "recomendacion";
    const volverHref = desdeRecomendacion ? "#/recomendacion" : "#/catalogo";
    const volverTexto = desdeRecomendacion
      ? "Volver a la recomendación"
      : "Volver al catálogo";

    return `
      <section class="game-detail o-container o-stack o-stack--lg">
        <p class="alert" id="estado-ficha" role="status"></p>
        <article class="game-detail__info" id="ficha">
          <h1 class="game-detail__fallback">Ficha del juego</h1>
        </article>
        <section class="related">
          <h2>Juegos parecidos</h2>
          <ul class="related__list o-grid" role="list" id="lista-parecidos"></ul>
        </section>
        <nav aria-label="Acciones de la ficha">
          <a class="button button--secondary button--back" href="${volverHref}">${volverTexto}</a>
        </nav>
      </section>
    `;
  },

  async iniciar({ parametros }) {
    await cargarFicha(parametros.id);
  },
};
