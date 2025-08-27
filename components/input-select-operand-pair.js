// components/input-select-operand-pair.js
import { store } from '../store.js';

const tpl = document.createElement('template');
tpl.innerHTML = `
  <style>
    .pair {
      display: flex;
      align-items: center;
      gap: .5rem;
      margin-bottom: 1rem;
    }
    .name { width: 4rem; font-weight: bold; }
    .inp  { width: 5rem; }
    button { cursor: pointer; }
  </style>
  <div class="pair">
    <span class="name"></span>
    <input type="number" class="inp"/>
    <button class="clear">C</button>
    <button class="backspace">←</button>
    <button class="del">🗑️</button>
    <button class="save">💾</button>
    <button class="restore">🔄</button>
  </div>
`;

export class InputSelectOperandPair extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode:'open' })
        .append(tpl.content.cloneNode(true));
  }

  connectedCallback() {
    this.idx    = +this.getAttribute('data-i');
    this.nameEl = this.shadowRoot.querySelector('.name');
    this.inp    = this.shadowRoot.querySelector('.inp');
    this.clear  = this.shadowRoot.querySelector('.clear');
    this.back   = this.shadowRoot.querySelector('.backspace');
    this.del    = this.shadowRoot.querySelector('.del');
    this.save   = this.shadowRoot.querySelector('.save');
    this.restore= this.shadowRoot.querySelector('.restore');

    // init
    const op = store.operands[this.idx];
    this.nameEl.textContent = op.name;
    this.inp.value          = op.value;

    // binding
    this.inp.oninput = e => store.update(this.idx, e.target.value);
    this.clear.onclick = () => store.update(this.idx, '');
    this.back.onclick = () => {
      const cur = store.operands[this.idx].value;
      store.update(this.idx, cur.slice(0,-1));
    };
    this.del.onclick = () => {
      store.remove(this.idx);
      this.remove();
    };
    this.save.onclick = () => {
      localStorage.setItem(`operand-${this.idx}`, op.value);
      alert(`Operand #${this.idx+1} saved 👍`);
    };
    this.restore.onclick = () => {
      const v = localStorage.getItem(`operand-${this.idx}`);
      if (v===null) return alert(`No saved for #${this.idx+1}`);
      store.update(this.idx, v);
    };

    // réagir aux updates globales
    this.sub = ops => {
      const v = store.operands[this.idx]?.value||'';
      if (this.inp.value !== v) this.inp.value = v;
    };
    store.subscribe(this.sub);
  }
}

customElements.define('input-select-operand-pair', InputSelectOperandPair);
