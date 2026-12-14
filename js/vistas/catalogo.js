import { obtenerTodos } from "../almacen.js";
import { iniciarFiltro, pintarListado, pintarContador } from "../ui.js";

let peticionActual = 0;

function leerJugadores(valor) {
  if (valor === "") {
    return null;
  }
  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero < 1 || numero > 8) {
    return null;
  }
  return numero;
}

function coincideFiltros(juego, filtros) {
  if (
    filtros.modos.length > 0 &&
    !filtros.modos.some((modo) => juego.modalidad.includes(modo))
  ) {
    return false;
  }

  if (filtros.jugadores !== null) {
    if (
      filtros.jugadores < juego.jugadoresMin ||
      filtros.jugadores > juego.jugadoresMax
    ) {
      return false;
    }
  }

  if (
    filtros.plataformas.length > 0 &&
    !filtros.plataformas.some((plataforma) =>
      juego.plataformas.includes(plataforma),
    )
  ) {
    return false;
  }

  if (
    filtros.generos.length > 0 &&
    !filtros.generos.some((genero) => juego.generoIds.includes(genero))
  ) {
    return false;
  }

  return true;
}

async function cargarCatalogo(filtros) {
  const estado = document.querySelector("#estado-juegos");
  const lista = document.querySelector("#listado-juegos");
  if (!estado || !lista) {
    return;
  }

  peticionActual += 1;
  const peticion = peticionActual;

  estado.textContent = "Cargando catálogo...";
  const parametros = new URLSearchParams();
  if (filtros.texto) {
    parametros.set("q", filtros.texto);
  }
  if (filtros.tiempo !== "cualquiera") {
    parametros.set("duracion", filtros.tiempo);
  }
  parametros.set("_sort", filtros.orden);
  parametros.set("_order", filtros.orden === "valoracion" ? "desc" : "asc");

  try {
    const [juegos, generos] = await Promise.all([
      obtenerTodos("juegos", parametros),
      obtenerTodos("generos"),
    ]);

    if (peticion !== peticionActual || !document.querySelector("#listado-juegos")) {
      return;
    }

    const jugadores = leerJugadores(filtros.jugadores || "");
    const juegosFiltrados = juegos.filter((juego) =>
      coincideFiltros(juego, {
        modos: filtros.modos || [],
        jugadores,
        plataformas: filtros.plataformas || [],
        generos: filtros.generos || [],
      }),
    );

    pintarListado(juegosFiltrados, generos);
    pintarContador(juegosFiltrados.length);
    if (juegosFiltrados.length === 0) {
      estado.textContent = "No hay juegos que cumplan estos filtros.";
    } else {
      estado.textContent = "";
    }
  } catch {
    if (peticion !== peticionActual || !document.querySelector("#estado-juegos")) {
      return;
    }
    estado.textContent =
      "No se ha podido conectar con el servidor. Inténtalo más tarde.";
  }
}

export const vistaCatalogo = {
  titulo: "Catálogo",

  render() {
    return `
      <section class="catalog o-container">
        <h1 class="catalog__title">Catálogo de juegos</h1>

        <h2 class="catalog__filters-title">Filtros de búsqueda</h2>
        <form class="filters catalog__filters" id="filtro">
          <p class="field">
            <label class="field__label" for="busqueda">Buscar</label>
            <input class="input" type="search" id="busqueda" name="busqueda">
          </p>
          <p class="field">
            <label class="field__label" for="orden">Ordenar por</label>
            <select class="input" name="orden" id="orden">
              <option value="valoracion">Valoración</option>
              <option value="titulo">Título</option>
            </select>
          </p>
          <fieldset class="filters__group">
            <legend class="filters__legend">Modo de juego</legend>
            <ul class="filters__chips" role="list">
              <li><label class="chip"><input class="chip__input" type="checkbox" name="modo" value="solo" id="modo-solo">Jugar solo</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="modo" value="grupo" id="modo-grupo">Jugar con amigos</label></li>
            </ul>
          </fieldset>

          <fieldset class="filters__group">
            <legend class="filters__legend">Jugadores</legend>
            <p class="field">
              <label class="field__label" for="jugadores">Número de jugadores</label>
              <input class="input" type="number" name="jugadores" id="jugadores" min="1" max="8">
            </p>
          </fieldset>

          <fieldset class="filters__group">
            <legend class="filters__legend">Tiempo disponible</legend>
            <ul class="filters__chips" role="list">
              <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" id="tiempo-cualquiera" value="cualquiera" checked>Cualquiera</label></li>
              <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" id="tiempo-corta" value="corta">Menos de 45 min</label></li>
              <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" id="tiempo-media" value="media">1-2 horas</label></li>
              <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" id="tiempo-larga" value="larga">Más de 2 horas</label></li>
            </ul>
          </fieldset>

          <fieldset class="filters__group">
            <legend class="filters__legend">Plataforma</legend>
            <ul class="filters__chips" role="list">
              <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" id="plataforma-pc" value="pc">PC</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" id="plataforma-playstation" value="playstation">PlayStation</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" id="plataforma-xbox" value="xbox">Xbox</label></li>
            </ul>
          </fieldset>

          <fieldset class="filters__group">
            <legend class="filters__legend">Géneros</legend>
            <ul class="filters__chips" role="list">
              <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" id="genero-accion" value="accion">Acción</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" id="genero-roguelike" value="roguelike">Roguelike</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" id="genero-cooperativo" value="cooperativo">Cooperativo</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" id="genero-estrategia" value="estrategia">Estrategia</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" id="genero-rol" value="rol">Rol/RPG</label></li>
              <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" id="genero-fps" value="fps">FPS</label></li>
            </ul>
          </fieldset>

          <button class="button button--secondary" type="reset">Limpiar filtros</button>
        </form>

        <section class="catalog__results">
          <h2>Resultados</h2>
          <p class="catalog__count" id="contador-juegos"></p>

          <p class="alert" id="estado-juegos" role="status"></p>
          <ul class="catalog__list o-grid" role="list" id="listado-juegos"></ul>
        </section>
      </section>
    `;
  },

  async iniciar() {
    iniciarFiltro("filtro", cargarCatalogo);
    await cargarCatalogo({
      texto: "",
      tiempo: "cualquiera",
      orden: "valoracion",
      modos: [],
      jugadores: "",
      plataformas: [],
      generos: [],
    });
  },
};
