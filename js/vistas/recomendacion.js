export const vistaRecomendacion = {
  titulo: "Recomendación",

  render() {
    return `
      <section class="recommendation o-container o-stack o-stack--lg">
        <h1 class="recommendation__title">Te recomendamos este juego para hoy</h1>

        <article class="card card--recommendation">
          <img class="card__media" src="img/helldivers-2.jpg" alt="Cosplay de Helldivers con armadura negra y amarilla" width="960" height="730">
          <header class="card__heading">
            <h2 class="card__title">HELLDIVERS 2</h2>
            <p class="card__rating">4.7 / 5</p>
          </header>
          <ul class="card__tags" role="list">
            <li class="chip">Acción</li>
            <li class="chip">Cooperativo</li>
            <li class="chip">Steam</li>
            <li class="chip">~30 min / partida</li>
          </ul>
          <p class="card__synopsis">Únete a las fuerzas de Helldivers y lucha por la libertad a través de una galaxia hostil en este frenético shooter cooperativo en tercera persona. Misiones dinámicas diseñadas para partidas de 30 a 45 minutos.</p>

          <section class="card__factors">
            <h3 class="card__factors-title">¿Por qué encaja contigo hoy?</h3>
            <p class="card__factors-count">3 factores claves</p>
            <ul class="card__factors-list" role="list">
              <li class="key-factor">
                <h4 class="key-factor__title">Duración exacta</h4>
                <p class="key-factor__text">Se adapta a tu partida rápida de menos de 45 min. Las operaciones estándar toman entre 20 y 35 minutos sin penalización por salida.</p>
              </li>
              <li class="key-factor">
                <h4 class="key-factor__title">Disponibilidad en Steam</h4>
                <p class="key-factor__text">Disponible directamente en tu plataforma preferida con sincronización en la nube y logros.</p>
              </li>
              <li class="key-factor">
                <h4 class="key-factor__title">Coincidencia de género</h4>
                <p class="key-factor__text">Coincide al 100% con tu gusto por Acción intensa y dinámica cooperativa o en escuadrón aleatorio instantáneo.</p>
              </li>
            </ul>
          </section>
        </article>

        <nav class="recommendation__actions" aria-label="Acciones de la recomendación">
          <a class="button button--secondary recommendation__back" href="#/preferencias">Modificar mis filtros</a>
          <a class="button button--secondary" href="#/recomendacion">Probar con otro juego</a>
          <a class="button button--primary" href="#/juego/helldivers-2">Ver detalles del juego</a>
        </nav>
      </section>
    `;
  },
};
