import { Router } from "./router.js";
import { vistaInicio } from "./vistas/inicio.js";
import { vistaNoEncontrada } from "./vistas/no-encontrada.js";
import { iniciarModal, pintarSesion } from "./ui.js";
import { obtenerTexto } from "./almacen.js";

const contenedor = document.querySelector("#app");

const router = new Router(contenedor, {
  obtenerSesion: leerSesion,
  rutaAcceso: "#/acceso",
  rutaInicio: "#/",
});

function leerSesion() {
  const texto = sessionStorage.getItem("sesion");
  if (texto === null) {
    return null;
  }
  return JSON.parse(texto);
}

function cerrarSesion() {
  sessionStorage.removeItem("sesion");
  actualizarSesion();
  router.cargarRutaActual();
}

function actualizarSesion() {
  pintarSesion(leerSesion(), cerrarSesion);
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

function registrarRutas() {
  router.registrar("#/", vistaInicio, { nombre: "inicio" });
  router.registrar("#/inicio", vistaInicio, { nombre: "inicio" });
  router.registrar("#/404", vistaNoEncontrada, { nombre: "no-encontrada" });
}

iniciarModal(cargarAyuda);
actualizarSesion();
registrarRutas();
router.iniciar();
