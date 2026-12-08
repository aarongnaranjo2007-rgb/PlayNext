import {
  crear,
  obtenerTodos,
  obtenerPorId,
  actualizar,
  borrar,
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

iniciarModal();

iniciarFormulario("form-contacto", reglasContacto, async (formulario) => {
  const aviso = document.querySelector("#error-guardar-mensaje");
  aviso.textContent = "";
  try {
    await crear("mensajes", leerMensaje(formulario));
    recordarContacto(formulario);
    cargarMensajes();
    return true;
  } catch {
    aviso.textContent = "No se ha podido enviar el mensaje. Inténtalo más tarde.";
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
    aviso.textContent = "No se ha podido guardar el usuario. Inténtalo más tarde.";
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
      estado.textContent = "No se ha podido cargar el usuario. Inténtalo más tarde.";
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
      estado.textContent = "No se ha podido borrar el usuario. Inténtalo más tarde.";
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
    estado.textContent = "No se ha podido conectar con el servidor. Inténtalo más tarde.";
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
    estado.textContent = "No se ha podido conectar con el servidor. Inténtalo más tarde.";
  }
}
cargarMensajes();

if (hayListado()) {
  const mostrarJuegos = (tiempo) => {
    const visibles = [];
    for (const juego of juegos) {
      if (tiempo === "cualquiera" || juego.duracion === tiempo) {
        visibles.push(juego);
      }
    }
    pintarListado(visibles, generos);
    pintarContador(visibles.length);
  };

  mostrarJuegos("cualquiera");
  iniciarFiltro("filtro", mostrarJuegos);
} else if (hayFicha()) {
  const id = location.search.slice(4);
  const juego = juegos.find((j) => j.id === id);
  pintarFicha(juego, generos);
  pintarParecidos(juego, juegos, generos);
}
