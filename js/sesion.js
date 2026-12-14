const CLAVE_SESION = "sesion";

export function leerSesion() {
  const texto = sessionStorage.getItem(CLAVE_SESION);
  if (texto === null) {
    return null;
  }
  return JSON.parse(texto);
}

export function guardarSesion(sesion) {
  sessionStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
}

export function borrarSesion() {
  sessionStorage.removeItem(CLAVE_SESION);
}
