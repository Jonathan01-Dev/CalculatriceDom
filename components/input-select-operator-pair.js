// components/input-select-operator-pair.js
import { store } from '../store.js';

const tpl = document.createElement('template');
tpl.innerHTML = `
  <style>
    .op-select {
      display: inline-block;
      margin: 0 .5rem;
    }
    select {
      padding: 0.25rem .5rem;
      font-size: 1rem;
      cursor: pointer;
    }
  </style>
  <div class="op-select">
    <select class="op">
      <option value="add">＋</option>
      <option value="substract">－</option>
      <option value="multiply">×</option>
      <option value="divide">÷</option>
    </select>
  </div>
`;

export class InputSelectOperatorPair extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode:'open' })
        .append(tpl.content.cloneNode(true));
  }

  connectedCallback() {
    this.idx = +this.getAttribute('data-i');
    this.sel = this.shadowRoot.querySelector('.op');
    // valeur par défaut
    this.sel.value = this.getAttribute('data-op') || 'add';

    this.sel.onchange = e => {
      this.dispatchEvent(new CustomEvent('operator-change', {
        detail: { idx: this.idx, op: e.target.value },
        bubbles: true
      }));
    };
  }
}

customElements.define('input-select-operator-pair', InputSelectOperatorPair);
