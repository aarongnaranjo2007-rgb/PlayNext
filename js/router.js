export class Router {
  constructor(contenedor, opciones = {}) {
    this.contenedor = contenedor;
    this.rutas = [];
    this.obtenerSesion = opciones.obtenerSesion || (() => null);
    this.rutaAcceso = opciones.rutaAcceso || "#/acceso";
    this.rutaInicio = opciones.rutaInicio || "#/";
    this.vistaActual = null;
  }

  registrar(ruta, vista, opciones = {}) {
    this.rutas.push({
      ruta,
      vista,
      requiereSesion: opciones.requiereSesion === true,
      soloInvitado: opciones.soloInvitado === true,
      nombre: opciones.nombre || "",
    });
  }

  iniciar() {
    window.addEventListener("hashchange", () => {
      this.cargarRutaActual();
    });
    this.cargarRutaActual();
  }

  navegar(hash) {
    location.hash = hash;
  }

  obtenerRutaActual() {
    const hashCompleto = location.hash || "#/";
    const [rutaConQuery, queryString = ""] = hashCompleto.split("?");
    let ruta = rutaConQuery || "#/";

    if (ruta === "#" || ruta === "") {
      ruta = "#/";
    }

    const consulta = new URLSearchParams(queryString);
    return { hash: hashCompleto, ruta, consulta };
  }

  resolverRuta(ruta) {
    for (const registro of this.rutas) {
      const parametros = this.compararRuta(registro.ruta, ruta);
      if (parametros !== null) {
        return { ...registro, parametros };
      }
    }
    return null;
  }

  compararRuta(patron, ruta) {
    const partesPatron = patron.replace(/^#/, "").split("/").filter(Boolean);
    const partesRuta = ruta.replace(/^#/, "").split("/").filter(Boolean);

    if (partesPatron.length !== partesRuta.length) {
      return null;
    }

    const parametros = {};
    for (let i = 0; i < partesPatron.length; i += 1) {
      const partePatron = partesPatron[i];
      const parteRuta = partesRuta[i];

      if (partePatron.startsWith(":")) {
        parametros[partePatron.slice(1)] = decodeURIComponent(parteRuta);
      } else if (partePatron !== parteRuta) {
        return null;
      }
    }

    return parametros;
  }

  comprobarProteccion(registro) {
    const sesion = this.obtenerSesion();

    if (registro.requiereSesion && !sesion) {
      return this.rutaAcceso;
    }

    if (registro.soloInvitado && sesion) {
      return this.rutaInicio;
    }

    return null;
  }

  async cargarRutaActual() {
    const actual = this.obtenerRutaActual();
    const registro = this.resolverRuta(actual.ruta) || this.resolverRuta("#/404");

    if (!registro) {
      this.contenedor.textContent = "Vista no encontrada.";
      return;
    }

    const redireccion = this.comprobarProteccion(registro);
    if (redireccion) {
      this.navegar(redireccion);
      return;
    }

    this.vistaActual = registro;
    this.actualizarEnlacesActivos(actual.ruta);
    document.body.className = registro.vista.claseBody || "";

    this.contenedor.innerHTML = registro.vista.render({
      parametros: registro.parametros || {},
      consulta: actual.consulta,
      sesion: this.obtenerSesion(),
    });

    document.title = registro.vista.titulo
      ? registro.vista.titulo + " · PlayNext"
      : "PlayNext";

    if (typeof registro.vista.iniciar === "function") {
      await registro.vista.iniciar({
        parametros: registro.parametros || {},
        consulta: actual.consulta,
        sesion: this.obtenerSesion(),
        navegar: (hash) => this.navegar(hash),
      });
    }

    this.contenedor.focus();
  }

  actualizarEnlacesActivos(ruta) {
    const rutaActiva = ruta === "#/inicio" ? "#/" : ruta;
    const enlaces = document.querySelectorAll("[data-ruta]");
    for (const enlace of enlaces) {
      if (enlace.dataset.ruta === rutaActiva) {
        enlace.setAttribute("aria-current", "page");
      } else {
        enlace.removeAttribute("aria-current");
      }
    }
  }
}
