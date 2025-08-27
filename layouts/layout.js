// layouts/layout.js
const tpl = document.createElement('template');
tpl.innerHTML = `
  <style>
    header { padding:1rem; background:ivory; text-align:center; }
    nav { display:flex; justify-content:center; gap:1rem; margin-top:0.5rem; }
    nav a { text-decoration:none; padding:.5rem 1rem; border:2px solid orangered; color:orangered; }
    nav a.active { background:orangered; color:white; }
    
    /* center the main content */
    main {
      max-width: 600px;
      margin: 2rem auto;      /* top/bottom 2rem, auto left/right */
      text-align: center;
    }
    /* give each block a little spacing */
    main > * {
    margin: .5rem 0;
    }
  </style>
  </style>
  <header>
    <h1>Web Calculator</h1>
    <nav>
    <nav>
      <a data-link href="#/keypads">Keypad View</a>
      <a data-link href="#/input">Input View</a>
      <a data-link href="#/about">About Us</a>
      <a href="#/config" title="Configuration">⚙️</a>
    </nav>
  
    </nav>
  </header>
`;

class LayoutComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode:'open' })
        .appendChild(tpl.content.cloneNode(true));
  }
}

customElements.define('layout-component', LayoutComponent);
