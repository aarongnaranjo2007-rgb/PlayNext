export const vistaNoEncontrada = {
  titulo: "Página no encontrada",

  render() {
    return `
      <section class="o-container o-stack">
        <h1>Página no encontrada</h1>
        <p>La ruta que has abierto no existe o todavía no se ha migrado a la SPA.</p>
        <p><a class="button button--secondary" href="#/">Volver al inicio</a></p>
      </section>
    `;
  },
};
