import { validarObligatorio, validarEmail } from "./validacion.js";

function nombresGeneros(juego, generos) {
  const nombres = juego.generoIds.map((id) => {
    const genero = generos.find((g) => g.id === id);
    return genero.nombre;
  });

  return nombres.join(", ");
}

function crearImagen({ src, alt = "", ancho, alto }, clase) {
  const imagen = document.createElement("img");
  imagen.className = clase;
  imagen.src = src;
  imagen.alt = alt;
  imagen.width = ancho;
  imagen.height = alto;
  return imagen;
}

function crearPortada(juego, clase) {
  if (!juego.portada || !juego.portadaAncho || !juego.portadaAlto) {
    return null;
  }

  return crearImagen(
    {
      src: juego.portada,
      alt: juego.portadaAlt ?? "",
      ancho: juego.portadaAncho,
      alto: juego.portadaAlto,
    },
    clase,
  );
}

export function crearTarjeta(juego, generos) {
  const li = document.createElement("li");
  const articulo = document.createElement("article");
  const titulo = document.createElement("h3");
  titulo.textContent = juego.titulo;

  const valoracion = document.createElement("p");
  valoracion.textContent = juego.valoracion + " / 5";

  const duracion = document.createElement("p");
  duracion.textContent = juego.duracionTexto;

  const precio = crearElemento("p", juego.precio.toFixed(2) + " €");

  const listaGeneros = document.createElement("p");
  listaGeneros.textContent = nombresGeneros(juego, generos);

  const enlace = document.createElement("a");
  enlace.textContent = "Ver detalles";
  const esSpa = document.querySelector("#app") !== null;
  enlace.href = esSpa ? "#/juego/" + juego.id : "ficha.html?id=" + juego.id;

  const portada = crearPortada(juego, "card__thumbnail");
  if (portada) {
    portada.loading = "lazy";
    articulo.appendChild(portada);
  }

  articulo.appendChild(titulo);
  articulo.appendChild(valoracion);
  articulo.appendChild(duracion);
  articulo.appendChild(precio);
  articulo.appendChild(listaGeneros);
  articulo.appendChild(enlace);
  li.appendChild(articulo);

  return li;
}

export function pintarListado(listaJuegos, generos) {
  const lista = document.querySelector("#listado-juegos");
  lista.textContent = "";

  for (const juego of listaJuegos) {
    lista.appendChild(crearTarjeta(juego, generos));
  }
}

export function pintarContador(total) {
  const contador = document.querySelector("#contador-juegos");
  contador.textContent = total + " juegos";
}

export function hayListado() {
  const lista = document.querySelector("#listado-juegos");
  if (lista) {
    return true;
  } else {
    return false;
  }
}

export function pintarFicha(juego, generos) {
  const ficha = document.querySelector("#ficha");

  if (!juego) {
    const aviso = document.createElement("h1");
    aviso.className = "game-detail__fallback";
    aviso.textContent = "Juego no encontrado";
    ficha.textContent = "";
    ficha.appendChild(aviso);
    return;
  }

  const titulo = document.createElement("h1");
  titulo.textContent = juego.titulo;

  const resumen = document.createElement("div");
  resumen.className = "game-detail__summary";
  const encabezado = document.createElement("header");
  encabezado.className = "game-detail__heading";

  const valoracion = document.createElement("p");
  valoracion.className = "game-detail__rating";
  valoracion.textContent = juego.valoracion + " / 5";
  encabezado.append(titulo, valoracion);

  const etiquetas = document.createElement("ul");
  etiquetas.className = "game-detail__tags";
  etiquetas.setAttribute("role", "list");
  const generosDelJuego = nombresGeneros(juego, generos);
  const etiquetasDelJuego = generosDelJuego ? generosDelJuego.split(", ") : [];
  etiquetasDelJuego.push(juego.duracionTexto);
  for (const etiqueta of etiquetasDelJuego) {
    const item = crearElemento("li", etiqueta);
    item.className = "chip";
    etiquetas.appendChild(item);
  }

  const sinopsis = document.createElement("p");
  sinopsis.textContent = juego.sinopsis;

  const compra = document.createElement("section");
  compra.className = "purchase";
  compra.setAttribute("aria-label", "Precio y tienda");
  const precio = document.createElement("p");
  precio.className = "purchase__price";
  precio.textContent = juego.precio.toFixed(2) + " €";
  const tienda = crearElemento("span", "en " + juego.tienda);
  tienda.className = "purchase__store";
  precio.appendChild(tienda);
  compra.appendChild(precio);
  resumen.append(encabezado, etiquetas, sinopsis, compra);

  const galeria = document.createElement("figure");
  galeria.className = "game-detail__gallery";
  const portada = crearPortada(juego, "game-detail__cover");
  if (portada) {
    galeria.appendChild(portada);
  } else {
    const marcador = document.createElement("span");
    marcador.className = "game-detail__cover";
    marcador.setAttribute("aria-hidden", "true");
    galeria.appendChild(marcador);
  }

  if (juego.miniportadas?.length) {
    const miniportadas = document.createElement("ul");
    miniportadas.className = "game-detail__thumbnails";
    miniportadas.setAttribute("role", "list");
    miniportadas.setAttribute("aria-label", "Más imágenes del juego");

    for (const foto of juego.miniportadas) {
      const item = document.createElement("li");
      const imagen = crearImagen(foto, "game-detail__thumbnail");
      imagen.loading = "lazy";
      item.appendChild(imagen);
      miniportadas.appendChild(item);
    }

    galeria.appendChild(miniportadas);
  }

  const datos = document.createElement("section");
  datos.className = "game-detail__technical";
  const tecnicos = document.createElement("h2");
  tecnicos.textContent = "Datos técnicos";

  const jugadores = document.createElement("p");
  jugadores.textContent =
    "Jugadores: " + juego.jugadoresMin + " a " + juego.jugadoresMax;

  const plataforma = document.createElement("p");
  plataforma.textContent = "Plataforma: " + juego.plataformaTexto;

  const compatibilidad = document.createElement("p");
  compatibilidad.textContent = "Compatibilidad: " + juego.compatibilidad;

  const modos = document.createElement("p");
  modos.textContent = "Modos: " + juego.modos;

  const espacio = document.createElement("p");
  espacio.textContent = "Espacio: " + juego.espacio;
  datos.append(tecnicos, jugadores, plataforma, compatibilidad, modos, espacio);

  const detalles = document.createElement("section");
  detalles.className = "game-detail__requirements";
  const tituloRequisitos = document.createElement("h2");
  tituloRequisitos.textContent = "Requisitos y detalles";

  const requisitos = document.createElement("ul");
  for (const requisito of juego.requisitos) {
    const item = document.createElement("li");
    item.textContent = requisito;
    requisitos.appendChild(item);
  }

  detalles.append(tituloRequisitos, requisitos);
  ficha.textContent = "";
  ficha.append(resumen, galeria, datos, detalles);
}

export function hayFicha() {
  const ficha = document.querySelector("#ficha");
  if (ficha) {
    return true;
  } else {
    return false;
  }
}

function crearElemento(etiqueta, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
}

export function iniciarModal(alAbrir) {
  const dialogo = document.createElement("dialog");
  dialogo.className = "project-dialog";
  dialogo.setAttribute("aria-labelledby", "titulo-dialogo");

  const titulo = crearElemento("h2", "Sobre PlayNext");
  titulo.id = "titulo-dialogo";

  const cerrar = crearElemento("button", "Cerrar");
  cerrar.type = "button";

  const queEs = crearElemento("h3", "¿Qué es PlayNext?");
  const queEsTexto = crearElemento(
    "p",
    "Una herramienta pensada para eliminar la indecisión al elegir videojuego, tanto si juegas en solitario como si buscas plan con amigos.",
  );

  const comoUsar = crearElemento("h3", "Cómo usar PlayNext");
  const ayuda = document.createElement("div");
  ayuda.id = "ayuda-texto";
  ayuda.className = "project-dialog__help";

  const entendido = crearElemento("button", "Entendido");
  entendido.type = "button";

  dialogo.appendChild(titulo);
  dialogo.appendChild(cerrar);
  dialogo.appendChild(queEs);
  dialogo.appendChild(queEsTexto);
  dialogo.appendChild(comoUsar);
  dialogo.appendChild(ayuda);
  dialogo.appendChild(entendido);
  document.body.appendChild(dialogo);

  function abrirDialogo(evento) {
    const tema = evento.currentTarget.dataset.dialogTheme;
    dialogo.className = "project-dialog";
    if (tema) {
      dialogo.classList.add("project-dialog--" + tema);
    }
    dialogo.showModal();
    alAbrir();
  }

  document.querySelector("header button").addEventListener("click", abrirDialogo);
  for (const boton of document.querySelectorAll("[data-dialog-theme]")) {
    boton.addEventListener("click", abrirDialogo);
  }
  cerrar.addEventListener("click", () => dialogo.close());
  entendido.addEventListener("click", () => dialogo.close());
}

export function mostrarError(campo, mensaje) {
  const aviso = document.querySelector("#error-" + campo.id);
  aviso.textContent = mensaje;
  campo.setAttribute("aria-invalid", "true");
}

export function limpiarError(campo) {
  const aviso = document.querySelector("#error-" + campo.id);
  aviso.textContent = "";
  campo.removeAttribute("aria-invalid");
}

function validarCampo(formulario, reglas, nombre) {
  const campo = formulario.elements[nombre];
  let error = null;

  if (campo.required && campo.type !== "checkbox") {
    error = validarObligatorio(campo.value);
  }
  if (error === null) {
    error = reglas[nombre](formulario.elements);
  }

  if (error === null) {
    limpiarError(campo);
    return true;
  }
  mostrarError(campo, error);
  return false;
}

function validarFormulario(formulario, reglas) {
  let primerCampoConError = null;

  for (const nombre in reglas) {
    formulario.elements[nombre].dataset.tocado = "true";
    const valido = validarCampo(formulario, reglas, nombre);
    if (!valido && primerCampoConError === null) {
      primerCampoConError = formulario.elements[nombre];
    }
  }

  if (primerCampoConError !== null) {
    primerCampoConError.focus();
    return false;
  }
  return true;
}

function activarValidacion(formulario, reglas) {
  for (const nombre in reglas) {
    const campo = formulario.elements[nombre];

    campo.addEventListener("blur", () => {
      campo.dataset.tocado = "true";
      validarCampo(formulario, reglas, nombre);
    });

    campo.addEventListener("input", () => {
      if (campo.dataset.tocado === "true") {
        validarCampo(formulario, reglas, nombre);
      }
    });
  }
}

export function iniciarFormulario(idFormulario, reglas, alEnviar) {
  const formulario = document.querySelector("#" + idFormulario);
  if (!formulario) {
    return;
  }

  activarValidacion(formulario, reglas);

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (validarFormulario(formulario, reglas)) {
      const guardado = await alEnviar(formulario);
      if (guardado) {
        vaciarFormulario(formulario);
      }
    }
  });
}

export function leerUsuario(formulario) {
  const campos = formulario.elements;
  return {
    id: campos.id.value,
    usuario: campos.usuario.value.trim(),
    correo: campos.correo.value.trim(),
    nacimiento: campos.nacimiento.value,
    acepto: campos.acepto.checked,
  };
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

function vaciarFormulario(formulario) {
  ponerModoEdicion(formulario, false);
  formulario.reset();
  if (formulario.elements.id) {
    formulario.elements.id.value = "";
  }
  for (const campo of formulario.elements) {
    delete campo.dataset.tocado;
    campo.removeAttribute("aria-invalid");
  }
}

export function pintarUsuarios(usuarios, idSesion) {
  const lista = document.querySelector("#lista-usuarios");
  if (!lista) {
    return;
  }

  lista.textContent = "";

  if (usuarios.length === 0) {
    lista.appendChild(
      crearElemento("li", "Todavía no hay usuarios registrados."),
    );
    return;
  }

  for (const usuario of usuarios) {
    const item = document.createElement("li");
    const datos = crearElemento(
      "p",
      usuario.usuario + " · " + usuario.correo + " · " + usuario.nacimiento,
    );

    item.appendChild(datos);

    if (String(usuario.id) === String(idSesion)) {
      const editar = crearElemento("button", "Editar");
      editar.type = "button";
      editar.dataset.accion = "editar";
      editar.dataset.id = usuario.id;

      const borrar = crearElemento("button", "Borrar");
      borrar.type = "button";
      borrar.dataset.accion = "borrar";
      borrar.dataset.id = usuario.id;

      item.appendChild(editar);
      item.appendChild(borrar);
    }
    lista.appendChild(item);
  }
}

export function iniciarCancelar(idFormulario, idBoton) {
  const formulario = document.querySelector("#" + idFormulario);
  const boton = document.querySelector("#" + idBoton);
  if (!formulario || !boton) {
    return;
  }

  boton.addEventListener("click", () => {
    vaciarFormulario(formulario);
    for (const campo of formulario.elements) {
      if (campo.id !== "") {
        const aviso = document.querySelector("#error-" + campo.id);
        if (aviso) {
          aviso.textContent = "";
        }
      }
    }
  });
}

export function iniciarLista(idLista, alPulsar) {
  const lista = document.querySelector("#" + idLista);
  if (!lista) {
    return;
  }

  lista.addEventListener("click", (evento) => {
    const boton = evento.target;
    if (boton.tagName === "BUTTON") {
      alPulsar(boton.dataset.accion, boton.dataset.id);
    }
  });
}

export function confirmarBorrado(texto) {
  return confirm(texto);
}

export function rellenarUsuario(usuario) {
  const formulario = document.querySelector("#form-registro");
  const campos = formulario.elements;

  ponerModoEdicion(formulario, true);
  campos.id.value = usuario.id;
  campos.usuario.value = usuario.usuario;
  campos.correo.value = usuario.correo;
  campos.nacimiento.value = usuario.nacimiento;
  campos.acepto.checked = usuario.acepto;
  campos.usuario.focus();
}

export function vaciarSiEditando(idFormulario, id) {
  const formulario = document.querySelector("#" + idFormulario);
  if (!formulario) {
    return;
  }
  if (formulario.elements.id.value === id) {
    vaciarFormulario(formulario);
  }
}

export function iniciarContador(idCampo, idContador) {
  const campo = document.querySelector("#" + idCampo);
  const contador = document.querySelector("#" + idContador);
  if (!campo || !contador) {
    return;
  }

  campo.addEventListener("input", () => {
    contador.textContent = campo.value.length + " / " + campo.maxLength;
  });

  campo.form.addEventListener("reset", () => {
    contador.textContent = "0 / " + campo.maxLength;
  });
}

export function leerMensaje(formulario) {
  const campos = formulario.elements;
  return {
    nombre: campos.nombre.value.trim(),
    email: campos.email.value.trim(),
    telefono: campos.telefono.value.trim(),
    motivo: campos.motivo.value,
    llamar: campos.llamar.checked,
    mensaje: campos.mensaje.value.trim(),
    fecha: new Date().toISOString(),
  };
}

export function pintarMensajes(mensajes, motivos) {
  const lista = document.querySelector("#lista-mensajes");
  if (!lista) {
    return;
  }

  lista.textContent = "";

  if (mensajes.length === 0) {
    lista.appendChild(
      crearElemento("li", "Todavía no has enviado ningún mensaje."),
    );
    return;
  }

  for (const mensaje of mensajes) {
    const item = document.createElement("li");
    const motivo = motivos.find((m) => m.id === mensaje.motivo);
    const cabecera = crearElemento("p", mensaje.nombre + " · " + motivo.nombre);
    const texto = crearElemento("p", mensaje.mensaje);

    const borrar = crearElemento("button", "Borrar");
    borrar.type = "button";
    borrar.dataset.accion = "borrar";
    borrar.dataset.id = mensaje.id;

    item.appendChild(cabecera);
    item.appendChild(texto);
    item.appendChild(borrar);
    lista.appendChild(item);
  }
}

function guardarCookie(nombre, valor, dias) {
  const caducidad = new Date();
  caducidad.setDate(caducidad.getDate() + dias);
  document.cookie =
    nombre +
    "=" +
    encodeURIComponent(valor) +
    "; expires=" +
    caducidad.toUTCString() +
    "; path=/";
}

function leerCookie(nombre) {
  const cookies = document.cookie.split("; ");
  for (const cookie of cookies) {
    const partes = cookie.split("=");
    if (partes[0] === nombre) {
      return decodeURIComponent(partes[1]);
    }
  }
  return null;
}

export function recordarContacto(formulario) {
  const campos = formulario.elements;
  guardarCookie("contactoNombre", campos.nombre.value.trim(), 30);
  guardarCookie("contactoEmail", campos.email.value.trim(), 30);
}

export function recordarCorreoContacto(formulario){
  const correo = formulario.elements.email.value

  if (correo === ""){
    guardarCookie("contactoEmail", "", -1);
    return;
  }
  if (validarEmail(correo)=== null){
    guardarCookie("contactoEmail", correo, 30);
  }
  
}

export function rellenarContacto() {
  const formulario = document.querySelector("#form-contacto");
  if (!formulario) {
    return;
  }

  const nombre = leerCookie("contactoNombre");
  const email = leerCookie("contactoEmail");
  if (nombre) {
    formulario.elements.nombre.value = nombre;
  }
  if (email) {
    formulario.elements.email.value = email;
  }
}

function leerValoresMultiples(formulario, nombre) {
  return Array.from(formulario.querySelectorAll(`[name="${nombre}"]:checked`)).map(
    (campo) => campo.value,
  );
}

export function iniciarFiltro(idFormulario, alCambiar) {
  const formulario = document.querySelector("#" + idFormulario);
  if (!formulario) {
    return;
  }

  const avisar = () => {
    alCambiar({
      texto: formulario.elements.busqueda.value.trim(),
      tiempo: formulario.elements.tiempo.value,
      orden: formulario.elements.orden.value,
      modos: leerValoresMultiples(formulario, "modo"),
      jugadores: formulario.elements.jugadores.value.trim(),
      plataformas: leerValoresMultiples(formulario, "plataforma"),
      generos: leerValoresMultiples(formulario, "genero"),
    });
  };

  formulario.addEventListener("input", avisar);
  formulario.addEventListener("reset", () => {
    setTimeout(avisar, 0);
  });
}

function comparteGenero(juego, otro) {
  const comparten = juego.generoIds.filter((id) => otro.generoIds.includes(id));
  return comparten.length > 0;
}

export function pintarParecidos(juego, juegos, generos) {
  const lista = document.querySelector("#lista-parecidos");
  lista.textContent = "";

  if (!juego) {
    return;
  }

  const parecidos = juegos.filter(
    (otro) => otro.id !== juego.id && comparteGenero(juego, otro),
  );

  if (parecidos.length === 0) {
    lista.appendChild(crearElemento("li", "No hay juegos parecidos."));
  } else {
    for (const parecido of parecidos) {
      lista.appendChild(crearTarjeta(parecido, generos));
    }
  }
}

export function pintarSesion(sesion, alCerrar) {
  const zona = document.querySelector("#zona-sesion");
  if (!zona) {
    return;
  }
  zona.textContent = "";
  const esSpa = document.querySelector("#app") !== null;

  if (sesion === null) {
    const enlace = crearElemento("a", "Acceder");
    enlace.className = "header__link";
    enlace.href = esSpa ? "#/acceso" : "acceso.html";
    enlace.dataset.ruta = "#/acceso";
    if (
      esSpa
        ? location.hash === "#/acceso"
        : location.pathname.endsWith("/acceso.html")
    ) {
      enlace.setAttribute("aria-current", "page");
    }
    zona.appendChild(enlace);
    return;
  }

  const saludo = crearElemento("span", "Hola, " + sesion.usuario + " ");

  const boton = crearElemento("button", "Cerrar sesión");
  boton.className = "header__link";
  boton.type = "button";
  boton.addEventListener("click", alCerrar);

  zona.append(saludo, boton);
}
