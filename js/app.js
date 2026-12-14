import { Router } from "./router.js";
import { vistaInicio } from "./vistas/inicio.js";
import { vistaCatalogo } from "./vistas/catalogo.js";
import { vistaFicha } from "./vistas/ficha.js";
import { vistaPreferencias } from "./vistas/preferencias.js";
import { vistaRecomendacion } from "./vistas/recomendacion.js";
import { vistaRegistro } from "./vistas/registro.js";
import { vistaContacto } from "./vistas/contacto.js";
import { vistaAcceso } from "./vistas/acceso.js";
import { vistaMiCuenta } from "./vistas/mi-cuenta.js";
import { vistaNoEncontrada } from "./vistas/no-encontrada.js";
import { iniciarModal, pintarSesion } from "./ui.js";
import { obtenerTexto } from "./almacen.js";
import { leerSesion, borrarSesion } from "./sesion.js";

const contenedor = document.querySelector("#app");

const router = new Router(contenedor, {
  obtenerSesion: leerSesion,
  rutaAcceso: "#/acceso",
  rutaInicio: "#/",
});

function cerrarSesion() {
  borrarSesion();
  window.dispatchEvent(new CustomEvent("sesion-actualizada"));
}

function actualizarSesion() {
  pintarSesion(leerSesion(), cerrarSesion);
}

window.addEventListener("sesion-actualizada", (evento) => {
  actualizarSesion();
  if (evento.detail?.recargar !== false) {
    router.cargarRutaActual();
  }
});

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
  router.registrar("#/catalogo", vistaCatalogo, { nombre: "catalogo" });
  router.registrar("#/juego/:id", vistaFicha, { nombre: "ficha" });
  router.registrar("#/preferencias", vistaPreferencias, {
    nombre: "preferencias",
  });
  router.registrar("#/recomendacion", vistaRecomendacion, {
    nombre: "recomendacion",
  });
  router.registrar("#/registro", vistaRegistro, { nombre: "registro" });
  router.registrar("#/contacto", vistaContacto, { nombre: "contacto" });
  router.registrar("#/acceso", vistaAcceso, { nombre: "acceso" });
  router.registrar("#/mi-cuenta", vistaMiCuenta, {
    nombre: "mi-cuenta",
    requiereSesion: true,
  });
  router.registrar("#/404", vistaNoEncontrada, { nombre: "no-encontrada" });
}

iniciarModal(cargarAyuda);
actualizarSesion();
registrarRutas();
router.iniciar();
