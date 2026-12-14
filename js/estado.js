let preferenciasSeleccionadas = null;
let idsMostrados = [];
let idJuegoActual = null;

export function guardarPreferencias(preferencias) {
  preferenciasSeleccionadas = preferencias;
  idsMostrados = [];
  idJuegoActual = null;
}

export function leerPreferencias() {
  return preferenciasSeleccionadas;
}

export function leerIdsMostrados() {
  return idsMostrados;
}

export function guardarIdMostrado(id) {
  if (!idsMostrados.includes(id)) {
    idsMostrados = [...idsMostrados, id];
  }
}

export function leerIdJuegoActual() {
  return idJuegoActual;
}

export function guardarIdJuegoActual(id) {
  idJuegoActual = id;
}
