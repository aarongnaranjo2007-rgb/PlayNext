import { obtenerTodos } from "../almacen.js";
import {
  guardarIdJuegoActual,
  guardarIdMostrado,
  leerIdJuegoActual,
  leerIdsMostrados,
  leerPreferencias,
} from "../estado.js";

function coincide(juego, preferencias) {
  if (preferencias.modo && !juego.modalidad.includes(preferencias.modo)) {
    return false;
  }
  if (preferencias.tiempo && juego.duracion !== preferencias.tiempo) {
    return false;
  }
  if (
    preferencias.plataformas.length > 0 &&
    !preferencias.plataformas.some((plataforma) =>
      juego.plataformas.includes(plataforma),
    )
  ) {
    return false;
  }
  if (
    preferencias.generos.length > 0 &&
    !preferencias.generos.some((genero) => juego.generoIds.includes(genero))
  ) {
    return false;
  }
  if (typeof preferencias.jugadores === "number") {
    if (
      preferencias.jugadores < juego.jugadoresMin ||
      preferencias.jugadores > juego.jugadoresMax
    ) {
      return false;
    }
  }
  return true;
}

function nombreGenero(id, generos) {
  const genero = generos.find((item) => item.id === id);
  return genero ? genero.nombre : id;
}

function nombresGeneros(juego, generos) {
  return juego.generoIds.map((id) => nombreGenero(id, generos));
}

function textoTiempo(duracion) {
  const textos = {
    corta: "Menos de 45 min",
    media: "1-2 horas",
    larga: "Más de 2 horas",
  };
  return textos[duracion] || duracion;
}

function textoModo(modo) {
  return modo === "grupo" ? "Jugar en grupo" : "Jugar solo";
}

function crearMotivos(juego, preferencias, generos) {
  const motivos = [];

  if (preferencias.tiempo) {
    motivos.push({
      titulo: "Tiempo disponible",
      texto: `Encaja con tu preferencia de tiempo: ${textoTiempo(preferencias.tiempo)}.`,
    });
  }

  if (preferencias.plataformas.length > 0) {
    const plataforma = preferencias.plataformas.find((item) =>
      juego.plataformas.includes(item),
    );
    const nombres = {
      pc: "PC",
      playstation: "PlayStation",
      xbox: "Xbox",
    };
    motivos.push({
      titulo: "Plataforma compatible",
      texto: `Está disponible en ${nombres[plataforma] || plataforma}, una de las plataformas que marcaste.`,
    });
  }

  if (preferencias.generos.length > 0) {
    const genero = preferencias.generos.find((item) =>
      juego.generoIds.includes(item),
    );
    motivos.push({
      titulo: "Coincidencia de género",
      texto: `Coincide con ${nombreGenero(genero, generos)}, uno de los géneros que marcaste.`,
    });
  }

  if (preferencias.modo) {
    motivos.push({
      titulo: "Modo de juego",
      texto: `Se puede jugar en la modalidad que elegiste: ${textoModo(preferencias.modo)}.`,
    });
  }

  if (motivos.length === 0) {
    motivos.push({
      titulo: "Selección del catálogo",
      texto: "Te mostramos un juego del catálogo porque no marcaste filtros.",
    });
  }

  return motivos.slice(0, 3);
}

function pintarMensaje(contenedor, titulo, texto, enlaceTexto, enlaceHref) {
  contenedor.innerHTML = `
    <h1 class="recommendation__title">${titulo}</h1>
    <p class="alert" role="status">${texto}</p>
    <p><a class="button button--secondary" href="${enlaceHref}">${enlaceTexto}</a></p>
  `;
}

function elegirJuego(coincidencias, idsMostrados, idActual) {
  const actual = coincidencias.find((juego) => juego.id === idActual);
  if (actual) {
    return actual;
  }

  const pendientes = coincidencias.filter(
    (juego) => !idsMostrados.includes(juego.id),
  );
  const candidatos = pendientes.length > 0 ? pendientes : coincidencias;
  return candidatos[Math.floor(Math.random() * candidatos.length)];
}

function pintarJuego(contenedor, juego, preferencias, generos, agotado) {
  const motivos = crearMotivos(juego, preferencias, generos);
  const etiquetas = [...nombresGeneros(juego, generos), juego.plataformaTexto, juego.duracionTexto];
  const portada = juego.portada
    ? `<img class="card__media" src="${juego.portada}" alt="${juego.portadaAlt || ""}" width="${juego.portadaAncho || 960}" height="${juego.portadaAlto || 730}">`
    : "";
  const aviso = agotado
    ? `<p class="alert" role="status">Ya has visto todos los juegos compatibles con estas preferencias.</p>`
    : "";
  const disabled = agotado ? " disabled" : "";

  contenedor.innerHTML = `
    <h1 class="recommendation__title">Te recomendamos este juego para hoy</h1>

    <article class="card card--recommendation">
      ${portada}
      <header class="card__heading">
        <h2 class="card__title">${juego.titulo}</h2>
        <p class="card__rating">${juego.valoracion} / 5</p>
      </header>
      <ul class="card__tags" role="list">
        ${etiquetas.map((etiqueta) => `<li class="chip">${etiqueta}</li>`).join("")}
      </ul>
      <p class="card__synopsis">${juego.sinopsis}</p>

      <section class="card__factors">
        <h3 class="card__factors-title">¿Por qué encaja contigo?</h3>
        <p class="card__factors-count">${motivos.length} factores clave</p>
        <ul class="card__factors-list" role="list">
          ${motivos
            .map(
              (motivo) => `
            <li class="key-factor">
              <h4 class="key-factor__title">${motivo.titulo}</h4>
              <p class="key-factor__text">${motivo.texto}</p>
            </li>
          `,
            )
            .join("")}
        </ul>
      </section>
    </article>

    ${aviso}

    <nav class="recommendation__actions" aria-label="Acciones de la recomendación">
      <a class="button button--secondary recommendation__back" href="#/preferencias">Modificar mis filtros</a>
      <button class="button button--secondary" type="button" id="otro-juego"${disabled}>Probar con otro juego</button>
      <a class="button button--primary" href="#/juego/${juego.id}?desde=recomendacion">Ver detalles del juego</a>
    </nav>
  `;
}

export const vistaRecomendacion = {
  titulo: "Recomendación",

  render() {
    return `
      <section class="recommendation o-container o-stack o-stack--lg" id="recomendacion">
        <p class="alert" role="status">Cargando recomendación...</p>
      </section>
    `;
  },

  async iniciar() {
    const contenedor = document.querySelector("#recomendacion");
    if (!contenedor) {
      return;
    }

    const preferencias = leerPreferencias();
    if (!preferencias) {
      pintarMensaje(
        contenedor,
        "Te recomendamos un juego para hoy",
        "Antes de ver una recomendación, elige tus preferencias.",
        "Ir a preferencias",
        "#/preferencias",
      );
      return;
    }

    try {
      const [juegos, generos] = await Promise.all([
        obtenerTodos("juegos"),
        obtenerTodos("generos"),
      ]);

      if (!document.querySelector("#recomendacion")) {
        return;
      }

      const coincidencias = juegos.filter((juego) => coincide(juego, preferencias));
      if (coincidencias.length === 0) {
        pintarMensaje(
          contenedor,
          "No hay juegos compatibles",
          "No hemos encontrado juegos que cumplan las preferencias que has marcado. Puedes cambiar los filtros y probar otra vez.",
          "Modificar preferencias",
          "#/preferencias",
        );
        return;
      }

      const mostrar = () => {
        const idsMostrados = leerIdsMostrados();
        const juego = elegirJuego(coincidencias, idsMostrados, leerIdJuegoActual());
        guardarIdJuegoActual(juego.id);
        guardarIdMostrado(juego.id);

        const agotado = coincidencias.every((candidato) =>
          leerIdsMostrados().includes(candidato.id),
        );
        pintarJuego(contenedor, juego, preferencias, generos, agotado);

        const botonOtro = document.querySelector("#otro-juego");
        if (botonOtro && !agotado) {
          botonOtro.addEventListener("click", () => {
            guardarIdJuegoActual(null);
            mostrar();
          });
        }
      };

      mostrar();
    } catch {
      if (document.querySelector("#recomendacion")) {
        pintarMensaje(
          contenedor,
          "No se ha podido cargar la recomendación",
          "Ha ocurrido un error al cargar los datos. Inténtalo de nuevo más tarde.",
          "Volver a preferencias",
          "#/preferencias",
        );
      }
    }
  },
};
