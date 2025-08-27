// pages/about-us.js
export default class AboutUs extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host {
          display: block;
          max-width: 600px;
          margin: 2rem auto;
          font-family: sans-serif;
          line-height: 1.5;
        }
        h2 {
          text-align: center;
          color: #007acc;
        }
        .team {
          margin-top: 1.5rem;
        }
        .team li {
          margin-bottom: 0.5rem;
        }
      </style>

      <h2>À propos de Web Calculator</h2>
      <p>
        Web Calculator est une petite application web
        qui vous permet de créer un nombre arbitraire d'opérandes,
        de sélectionner entre elles des opérations (+, −, ×, ÷),
        et de visualiser le résultat en temps réel.
        Vous pouvez saisir directement vos nombres ou utiliser le
        pavé numérique intégré, sauvegarder/restaurer votre configuration
        dans le <code>localStorage</code>, et naviguer entre plusieurs vues
        grâce au router.
      </p>

      <h3>Membres de l’équipe</h3>
      <ul class="team">
        <li>Dorian MÉVIAL — Composants de saisie et pavé numérique</li>
        <li>Maxime OSORIO — Conception du store et gestion du state</li>
        <li>Jonathan AZIAGBENON— Tests Cypress & coverage</li>
        <li>Christophe GUILLOU —  (pavé numérique, coverage)</li>
      </ul>
    `;
  }
}

customElements.define('about-us', AboutUs);
