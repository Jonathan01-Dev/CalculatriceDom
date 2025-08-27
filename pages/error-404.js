export default class Error404 extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = `
        <h2>404 — Page Not Found</h2>
        <p>Cette page n’existe pas.</p>
      `;
    }
  }
  customElements.define('error-404', Error404);
  