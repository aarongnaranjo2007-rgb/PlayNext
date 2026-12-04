import { juegos, generos, motivos } from "./datos.js";
import { crear, obtenerTodos, obtenerPorId, actualizar, borrar } from "./almacen.js";
import { pintarListado, pintarContador, hayListado, hayFicha, pintarFicha, iniciarModal,
    iniciarFormulario, leerUsuario, pintarUsuarios, iniciarCancelar,
    iniciarLista, confirmarBorrado, rellenarUsuario, vaciarSiEditando, iniciarContador,
    leerMensaje, pintarMensajes, recordarContacto, rellenarContacto, iniciarFiltro, pintarParecidos } from "./ui.js";
import { reglasRegistro, reglasContacto } from "./validacion.js";

iniciarModal();

iniciarFormulario("form-contacto", reglasContacto, formulario => {
    crear("mensajes", leerMensaje(formulario));
    recordarContacto(formulario);
    pintarMensajes(obtenerTodos("mensajes"), motivos);
});
rellenarContacto();

iniciarContador("mensaje", "contador-mensaje");

iniciarFormulario("form-registro", reglasRegistro, formulario => {
    const usuario = leerUsuario(formulario);
    if (usuario.id){
        actualizar("usuarios", usuario.id, usuario);
    }else{
        crear("usuarios", usuario);
    }
    pintarUsuarios(obtenerTodos("usuarios"));
});

iniciarCancelar("form-registro", "cancelar");

iniciarLista("lista-usuarios", (accion, id) => {
    if (accion === "editar"){
        rellenarUsuario(obtenerPorId("usuarios", id));
    }
    if (accion === "borrar" && confirmarBorrado("¿Seguro que quieres borrar este usuario?")) {
        borrar("usuarios", id);
        vaciarSiEditando("form-registro", id);
        pintarUsuarios(obtenerTodos("usuarios"));
    }
});
pintarUsuarios(obtenerTodos("usuarios"));
iniciarLista("lista-mensajes", (accion, id) => {
    if (accion === "borrar" && confirmarBorrado("¿Seguro que quieres borrar este mensaje?")){
        borrar("mensajes", id);
        pintarMensajes(obtenerTodos("mensajes"), motivos);
    }
});
pintarMensajes(obtenerTodos("mensajes"), motivos);

if (hayListado()) {
    const mostrarJuegos = tiempo => {
        const visibles = [];
        for (const juego of juegos){
            if (tiempo === "cualquiera" || juego.duracion === tiempo){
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
    const juego = juegos.find(j => j.id === id);
    pintarFicha(juego, generos);
    pintarParecidos(juego,juegos,generos);
}


