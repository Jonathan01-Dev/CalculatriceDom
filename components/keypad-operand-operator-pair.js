import { store } from '../store.js';

const tpl1 = document.createElement('template');
tpl1.innerHTML = `
  <style>
    .operand-operator {
      display: flex;
      align-items: center;
      gap: .5rem;
      margin-bottom: .25rem;
    }
    .name { width: 4rem; font-weight: bold; }
    .display { min-width: 3rem; text-align: right; border: 1px solid #ccc; padding: .25rem; }
    .pad { display: inline-flex; gap: .25rem; }
    .pad button { width: 2rem; height:2rem; background: #fff; border:1px solid #333; cursor:pointer; }
    button.clear, button.back, button.del, button.save, button.restore { margin-left: .25rem; cursor:pointer; }
  </style>
  <div class="operand-operator">
    <span class="name"></span>
    <div class="display">0</div>
    <div class="pad">
      ${[1,2,3,4,5,6,7,8,9,'-',0,'.']
        .map(d => `<button class="digit">${d}</button>`).join('')}
      <button class="clear">C</button>
      <button class="back">Del</button>
    </div>
    <button class="del">🗑️</button>
    <button class="save">💾</button>
    <button class="restore">🔄</button>
  </div>
`;

export class KeypadOperandOperatorPair extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).append(tpl1.content.cloneNode(true));
  }
  connectedCallback() {
    this.idx = +this.getAttribute('data-i');
    this.nameEl    = this.shadowRoot.querySelector('.name');
    this.displayEl = this.shadowRoot.querySelector('.display');

    // init name & value
    const op = store.operands[this.idx];
    this.nameEl.textContent    = op.name;
    this.displayEl.textContent = op.value || '0';

    // digit buttons
    this.shadowRoot.querySelectorAll('.digit').forEach(btn => {
      btn.onclick = () => store.update(this.idx, store.operands[this.idx].value + btn.textContent);
    });
    // clear
    this.shadowRoot.querySelector('button.clear').onclick = () => store.update(this.idx, '');
    // backspace
    this.shadowRoot.querySelector('button.back').onclick = () => {
      const cur = store.operands[this.idx].value;
      store.update(this.idx, cur.slice(0,-1));
    };
    // delete
    this.shadowRoot.querySelector('button.del').onclick = () => {
      store.remove(this.idx);
      this.remove();
    };
    // save / restore local
    this.shadowRoot.querySelector('button.save').onclick = () => {
      localStorage.setItem(`operand-${this.idx}`, store.operands[this.idx].value);
      alert(`Operand #${this.idx+1} saved`);
    };
    this.shadowRoot.querySelector('button.restore').onclick = () => {
      const v = localStorage.getItem(`operand-${this.idx}`);
      if (v == null) return alert('No saved value');
      store.update(this.idx, v);
    };

    // subscribe updates
    this.sub = () => {
      const v = store.operands[this.idx]?.value || '';
      this.displayEl.textContent = v || '0';
    };
    store.subscribe(this.sub);
  }
}
customElements.define('keypad-operand-operator-pair', KeypadOperandOperatorPair);