import {
  esDemoPublica,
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
  pintarSesion,
} from "./ui.js";
import { reglasRegistro, reglasContacto, reglasAcceso } from "./validacion.js";

iniciarModal(cargarAyuda);

if (esDemoPublica) {
  const formulario = document.querySelector(
    "#form-contacto, #form-registro, #form-acceso",
  );
  if (formulario) {
    for (const control of formulario.elements) {
      control.disabled = true;
    }
    const aviso = formulario.querySelector(".alert");
    aviso.className = "alert";
    aviso.setAttribute("role", "status");
    aviso.textContent =
      "Este formulario se puede probar con la API local. La demo pública es de solo lectura.";
  }
}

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
  const sesion = leerSesion();
  if (sesion === null || String(sesion.id) !== id) {
    return;
  }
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
      cerrarSesion();
    } catch {
      estado.textContent =
        "No se ha podido borrar el usuario. Inténtalo más tarde.";
    }
  }
});

async function cargarUsuarios() {
  const estado = document.querySelector("#estado-usuarios");
  if (!estado || esDemoPublica) {
    return;
  }

  estado.textContent = "Cargando usuarios…";
  try {
    const usuarios = await obtenerTodos("usuarios");
    const sesion = leerSesion();
    pintarUsuarios(usuarios, sesion === null ? null : sesion.id);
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
  if (!estado || esDemoPublica) {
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
    const texto = await obtenerTexto("ayuda.txt");
    ayuda.textContent = "";
    for (const bloque of texto.trim().split(/\r?\n\s*\r?\n/)) {
      const parrafo = document.createElement("p");
      parrafo.textContent = bloque;
      ayuda.appendChild(parrafo);
    }
  } catch {
    ayuda.textContent = "No se ha podido cargar la ayuda. Inténtalo más tarde.";
  }
}

iniciarFormulario("form-acceso", reglasAcceso, async (formulario) => {
  const aviso = document.querySelector("#error-acceso");
  aviso.className = "alert alert--error";
  aviso.setAttribute("role", "alert");
  aviso.textContent = "";
  try {
    const parametros = new URLSearchParams();
    parametros.set("usuario", formulario.elements.usuario.value.trim());
    parametros.set("correo", formulario.elements.correo.value.trim());
    const encontrados = await obtenerTodos("usuarios", parametros);
    if (encontrados.length === 0) {
      aviso.textContent = "Usuario o correo incorrectos.";
      return false;
    }
    sessionStorage.setItem(
      "sesion",
      JSON.stringify({
        id: encontrados[0].id,
        usuario: encontrados[0].usuario,
      }),
    );
    actualizarSesion();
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

function leerSesion() {
  const texto = sessionStorage.getItem("sesion");
  if (texto === null) {
    return null;
  }
  return JSON.parse(texto);
}

function cerrarSesion() {
  const sesion = leerSesion();
  sessionStorage.removeItem("sesion");
  if (sesion !== null) {
    vaciarSiEditando("form-registro", String(sesion.id));
  }
  actualizarSesion();
}

function actualizarSesion() {
  pintarSesion(leerSesion(), cerrarSesion);
  cargarUsuarios();
}

pintarSesion(leerSesion(), cerrarSesion);

if (hayListado()) {
  cargarCatalogo({ texto: "", tiempo: "cualquiera", orden: "valoracion" });
  iniciarFiltro("filtro", cargarCatalogo);
} else if (hayFicha()) {
  cargarFicha();
}
