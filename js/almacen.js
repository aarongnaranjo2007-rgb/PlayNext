const URL_API = "http://localhost:3000";

export const esDemoPublica = !["localhost", "127.0.0.1", "[::1]"].includes(
  location.hostname,
);

let catalogoPublico;

async function obtenerDatosPublicos(coleccion) {
  if (coleccion !== "juegos" && coleccion !== "generos") {
    throw new Error("Esta colección necesita la API local.");
  }

  if (!catalogoPublico) {
    const ruta = new URL("../catalogo-publico.json", import.meta.url);
    const respuesta = await fetch(ruta);
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el catálogo de la demo.");
    }
    catalogoPublico = await respuesta.json();
  }

  return catalogoPublico[coleccion];
}

function filtrarJuegosPublicos(juegos, parametros) {
  const consulta = (parametros.get("q") || "").toLowerCase();
  const duracion = parametros.get("duracion");
  const resultado = juegos.filter((juego) => {
    const coincide = Object.values(juego).some((valor) =>
      String(valor).toLowerCase().includes(consulta),
    );
    return coincide && (!duracion || juego.duracion === duracion);
  });

  const orden = parametros.get("_sort");
  if (orden === "titulo" || orden === "valoracion") {
    const sentido = parametros.get("_order") === "desc" ? -1 : 1;
    resultado.sort((a, b) => {
      const diferencia =
        orden === "titulo"
          ? a.titulo.localeCompare(b.titulo, "es")
          : a.valoracion - b.valoracion;
      return diferencia * sentido;
    });
  }
  return resultado;
}

function pedirApi(url, opciones) {
  if (esDemoPublica) {
    throw new Error("La demo pública es de solo lectura.");
  }
  return fetch(url, opciones);
}

export async function obtenerTodos(coleccion, parametros) {
  if (esDemoPublica) {
    const datos = await obtenerDatosPublicos(coleccion);
    return coleccion === "juegos" && parametros
      ? filtrarJuegosPublicos(datos, parametros)
      : datos;
  }

  let url = URL_API + "/" + coleccion;
  if (parametros && parametros.toString()) {
    url += "?" + parametros.toString();
  }

  const respuesta = await pedirApi(url, { method: "GET" });
  if (!respuesta.ok) {
    throw new Error("Error " + respuesta.status + " al cargar " + coleccion);
  }
  return respuesta.json();
}

export async function obtenerPorId(coleccion, id) {
  if (esDemoPublica) {
    const datos = await obtenerDatosPublicos(coleccion);
    return datos.find((dato) => String(dato.id) === id) || null;
  }

  const respuesta = await pedirApi(URL_API + "/" + coleccion + "/" + id, {
    method: "GET",
  });
  if (respuesta.status === 404) {
    return null;
  }
  if (!respuesta.ok) {
    throw new Error(
      "Error " + respuesta.status + " al cargar " + coleccion + "/" + id,
    );
  }
  return respuesta.json();
}

export async function crear(coleccion, dato) {
  const nuevo = { ...dato };
  delete nuevo.id;

  const respuesta = await pedirApi(URL_API + "/" + coleccion, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevo),
  });
  if (!respuesta.ok) {
    throw new Error("Error " + respuesta.status + " al crear en " + coleccion);
  }
  return respuesta.json();
}

export async function actualizar(coleccion, id, dato) {
  const respuesta = await pedirApi(URL_API + "/" + coleccion + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dato),
  });
  if (!respuesta.ok) {
    throw new Error(
      "Error " + respuesta.status + " al actualizar " + coleccion + "/" + id,
    );
  }
  return respuesta.json();
}

export async function borrar(coleccion, id) {
  const respuesta = await pedirApi(URL_API + "/" + coleccion + "/" + id, {
    method: "DELETE",
  });
  if (!respuesta.ok) {
    throw new Error(
      "Error " + respuesta.status + " al borrar " + coleccion + "/" + id,
    );
  }
}

export async function obtenerTexto(ruta) {
  const respuesta = await fetch(ruta, { method: "GET" });
  if (!respuesta.ok) {
    throw new Error("Error " + respuesta.status + " al cargar " + ruta);
  }
  return respuesta.text();
}
