// components/keypad-operand-result-pair.js
import { store } from '../store.js';

const tpl = document.createElement('template');
tpl.innerHTML = `
  <style>
    .operand-result { display:flex; align-items:center; gap:.5rem; margin-bottom:1rem; }
    .operand-result .display { width:3rem; text-align:right; }
    output { font-weight:bold; }
  </style>
  <div class="operand-result">
    <div class="display">0</div>
    <output>0</output>
  </div>
`;

export class KeypadOperandResultPair extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).append(tpl.content.cloneNode(true));
  }

  connectedCallback() {
    this.idx = +this.getAttribute('data-i');
    this.display = this.shadowRoot.querySelector('.display');
    this.out     = this.shadowRoot.querySelector('output');

    this.updateBoth();
    this.sub = () => this.updateBoth();
    store.subscribe(this.sub);
  }

  updateBoth() {
    const v = parseFloat(store.operands[this.idx]?.value);
    this.display.textContent = isNaN(v) ? '0' : v.toString();
    this.out.textContent     = isNaN(v) ? '0' : v.toString();
  }
}

customElements.define(
  'keypad-operand-result-pair',
  KeypadOperandResultPair
);
