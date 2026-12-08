import {
  crear,
  obtenerTodos,
  obtenerPorId,
  actualizar,
  borrar,
  obtenerTexto,
} from "./almacen.js";
import {
  pintarListado,
  pintarContador,
  hayListado,
  hayFicha,
  pintarFicha,
  iniciarModal,
  iniciarFormulario,
  leerUsuario,
  pintarUsuarios,
  iniciarCancelar,
  iniciarLista,
  confirmarBorrado,
  rellenarUsuario,
  vaciarSiEditando,
  iniciarContador,
  leerMensaje,
  pintarMensajes,
  recordarContacto,
  rellenarContacto,
  iniciarFiltro,
  pintarParecidos,
} from "./ui.js";
import { reglasRegistro, reglasContacto } from "./validacion.js";

iniciarModal(cargarAyuda);

iniciarFormulario("form-contacto", reglasContacto, async (formulario) => {
  const aviso = document.querySelector("#error-guardar-mensaje");
  aviso.textContent = "";
  try {
    await crear("mensajes", leerMensaje(formulario));
    recordarContacto(formulario);
    cargarMensajes();
    return true;
  } catch {
    aviso.textContent =
      "No se ha podido enviar el mensaje. Inténtalo más tarde.";
    return false;
  }
});
rellenarContacto();

iniciarContador("mensaje", "contador-mensaje");

iniciarFormulario("form-registro", reglasRegistro, async (formulario) => {
  const aviso = document.querySelector("#error-guardar-usuario");
  aviso.textContent = "";
  const usuario = leerUsuario(formulario);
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
  const estado = document.querySelector("#estado-usuarios");
  if (accion === "editar") {
    try {
      const usuario = await obtenerPorId("usuarios", id);
      rellenarUsuario(usuario);
    } catch {
      estado.textContent =
        "No se ha podido cargar el usuario. Inténtalo más tarde.";
    }
  }
  if (
    accion === "borrar" &&
    confirmarBorrado("¿Seguro que quieres borrar este usuario?")
  ) {
    try {
      await borrar("usuarios", id);
      vaciarSiEditando("form-registro", id);
      cargarUsuarios();
    } catch {
      estado.textContent =
        "No se ha podido borrar el usuario. Inténtalo más tarde.";
    }
  }
});

async function cargarUsuarios() {
  const estado = document.querySelector("#estado-usuarios");
  if (!estado) {
    return;
  }

  estado.textContent = "Cargando usuarios…";
  try {
    const usuarios = await obtenerTodos("usuarios");
    pintarUsuarios(usuarios);
    estado.textContent = "";
  } catch {
    estado.textContent =
      "No se ha podido conectar con el servidor. Inténtalo más tarde.";
  }
}
cargarUsuarios();

iniciarLista("lista-mensajes", async (accion, id) => {
  if (
    accion === "borrar" &&
    confirmarBorrado("¿Seguro que quieres borrar este mensaje?")
  ) {
    try {
      await borrar("mensajes", id);
      cargarMensajes();
    } catch {
      document.querySelector("#estado-mensajes").textContent =
        "No se ha podido borrar el mensaje. Inténtalo más tarde.";
    }
  }
});

async function cargarMensajes() {
  const estado = document.querySelector("#estado-mensajes");
  if (!estado) {
    return;
  }

  estado.textContent = "Cargando mensajes…";
  try {
    const mensajes = await obtenerTodos("mensajes");
    const motivos = await obtenerTodos("motivos");
    pintarMensajes(mensajes, motivos);
    estado.textContent = "";
  } catch {
    estado.textContent =
      "No se ha podido conectar con el servidor. Inténtalo más tarde.";
  }
}
cargarMensajes();

async function cargarCatalogo(filtros) {
  const estado = document.querySelector("#estado-juegos");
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
    const juegos = await obtenerTodos("juegos", parametros);
    const generos = await obtenerTodos("generos");
    pintarListado(juegos, generos);
    pintarContador(juegos.length);
    if (juegos.length === 0) {
      estado.textContent = "No hay juegos que cumplan estos filtros.";
    } else {
      estado.textContent = "";
    }
  } catch {
    estado.textContent =
      "No se ha podido conectar con el servidor. Inténtalo más tarde.";
  }
}

async function cargarFicha() {
  const estado = document.querySelector("#estado-ficha");
  const id = location.search.slice(4);
  estado.textContent = "Cargando ficha...";

  try {
    const juego = await obtenerPorId("juegos", id);
    const generos = await obtenerTodos("generos");
    const juegos = await obtenerTodos("juegos");
    pintarFicha(juego, generos);
    pintarParecidos(juego, juegos, generos);
    estado.textContent = "";
  } catch {
    estado.textContent =
      "No se ha podido conectar con el servidor. Inténtalo más tarde.";
  }
}

async function cargarAyuda() {
  const ayuda = document.querySelector("#ayuda-texto");
  ayuda.textContent = "Cargando ayuda…";
  try {
    ayuda.textContent = await obtenerTexto("ayuda.txt");
  } catch {
    ayuda.textContent = "No se ha podido cargar la ayuda. Inténtalo más tarde.";
  }
}

if (hayListado()) {
  cargarCatalogo({ texto: "", tiempo: "cualquiera", orden: "valoracion" });
  iniciarFiltro("filtro", cargarCatalogo);
} else if (hayFicha()) {
  cargarFicha();
}
