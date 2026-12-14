export const vistaInicio = {
  titulo: "Inicio",
  claseBody: "home",

  render() {
    return `
      <section class="hero o-container">
        <header class="hero__heading">
          <h1 class="hero__title">¿A qué juego jugar ahora mismo?</h1>
          <p class="hero__subtitle">Descubre qué jugar solo o con amigos en menos de 2 minutos</p>
        </header>
        <a class="button button--primary" href="#/preferencias">Elegir por mí</a>

        <p class="hero__label">O entra directamente</p>
        <ul class="hero__quick-access" role="list">
          <li><a class="button button--secondary" href="#/preferencias?modo=solo">Jugar solo</a></li>
          <li><a class="button button--secondary" href="#/preferencias?modo=grupo">Jugar con amigos</a></li>
        </ul>
      </section>
    `;
  },
};
