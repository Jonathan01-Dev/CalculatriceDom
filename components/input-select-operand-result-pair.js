// components/input-select-operand-result-pair.js
import { store } from '../store.js';

const tpl = document.createElement('template');
tpl.innerHTML = `
  <style>
    .operand-result { display: flex; align-items: center; gap: .5rem; margin-bottom:1rem; }
    .operand-result input { width: 5rem; }
    span { font-weight: bold; }
  </style>
  <div class="operand-result">
    <input type="number" class="inp" />
    <span>=</span>
    <output class="res">0</output>
  </div>
`;

export class InputSelectOperandResultPair extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).append(tpl.content.cloneNode(true));
  }

  connectedCallback() {
    this.idx = +this.getAttribute('data-i');
    this.inp = this.shadowRoot.querySelector('.inp');
    this.out = this.shadowRoot.querySelector('.res');

    // init
    this.inp.value = store.operands[this.idx]?.value || '';
    this.updateResult();

    // binding
    this.inp.oninput = e => {
      store.update(this.idx, e.target.value);
    };

    // réagir aux changements
    this.sub = () => this.updateResult();
    store.subscribe(this.sub);
  }

  updateResult() {
    const v = parseFloat(store.operands[this.idx]?.value);
    this.out.textContent = isNaN(v) ? '0' : v.toString();
  }
}

customElements.define(
  'input-select-operand-result-pair',
  InputSelectOperandResultPair
);
