export const vistaPreferencias = {
  titulo: "Preferencias",

  render() {
    return `
      <section class="preferences-page o-container o-stack">
        <h1>Tus preferencias</h1>
        <form class="preferences" id="form-preferencias">
          <fieldset class="preferences__mode">
            <legend class="u-visually-hidden">Modo de juego</legend>
            <label class="preferences__option"><input type="radio" name="modo" value="solo">Jugar solo</label>
            <label class="preferences__option"><input type="radio" name="modo" value="grupo">Jugar en grupo</label>
          </fieldset>

          <section class="preferences__group">
            <h2 class="preferences__heading">Tiempo y plataforma</h2>
            <fieldset class="preferences__field">
              <legend class="preferences__legend">Tiempo disponible</legend>
              <ul class="preferences__chips" role="list">
                <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" value="corta">&lt; 45 min</label></li>
                <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" value="media">1-2 horas</label></li>
                <li><label class="chip"><input class="chip__input" type="radio" name="tiempo" value="larga">+ 2 horas</label></li>
              </ul>
            </fieldset>
            <fieldset class="preferences__field">
              <legend class="preferences__legend">Plataforma</legend>
              <ul class="preferences__chips" role="list">
                <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" value="pc">PC</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" value="playstation">PlayStation</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="plataforma" value="xbox">Xbox</label></li>
              </ul>
            </fieldset>
          </section>

          <section class="preferences__group">
            <h2 class="preferences__heading">Géneros</h2>
            <fieldset class="preferences__field">
              <legend class="preferences__legend">Género o estilo preferido</legend>
              <ul class="preferences__chips" role="list">
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="accion">Acción</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="roguelike">Roguelike</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="cooperativo">Cooperativo</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="estrategia">Estrategia</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="rol">Rol/RPG</label></li>
                <li><label class="chip"><input class="chip__input" type="checkbox" name="genero" value="fps">FPS</label></li>
              </ul>
            </fieldset>
          </section>

          <p class="preferences__actions">
            <button class="button button--primary" type="submit">Ver recomendación</button>
            <button class="preferences__reset" type="reset">Restablecer filtros</button>
          </p>
        </form>
      </section>
    `;
  },

  iniciar({ navegar }) {
    const formulario = document.querySelector("#form-preferencias");
    if (!formulario) {
      return;
    }

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      navegar("#/recomendacion");
    });
  },
};
