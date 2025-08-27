import { store } from '../store.js';
import '../components/input-select-operand-pair.js';
import '../components/input-select-operator-pair.js';

class InputView extends HTMLElement {
  constructor() {
    super();
    this.selectedOps = [];
  }

  connectedCallback() {
    this.innerHTML = `
      <h2>Input Operands</h2>
      <button id="add">➕ Add operand</button>
      <form id="list"></form>
      <div class="storage-buttons">
        <button id="save">💾 Save Locally</button>
        <button id="restore">🔄 Restore</button>
      </div>
      <div id="result" class="result">Result: 0</div>
    `;

    this.list     = this.querySelector('#list');
    this.resultEl = this.querySelector('#result');
    this.querySelector('#add').onclick     = () => store.add();
    this.querySelector('#save').onclick    = () => this.saveLocally();
    this.querySelector('#restore').onclick = () => this.restoreLocally();

    store.subscribe(ops => {
      this.selectedOps = new Array(Math.max(0, ops.length - 1))
        .fill('add')
        .map((v, i) => store.operators[i] || v);

      this.render(ops);
      this.computeAndShow();
    });
  }

  render(ops) {
    const html = [];
    ops.forEach((_, i) => {
      html.push(`<input-select-operand-pair data-i="${i}"></input-select-operand-pair>`);
      if (i < ops.length - 1) {
        html.push(`
          <input-select-operator-pair
            data-i="${i}"
            data-op="${this.selectedOps[i]}"
          ></input-select-operator-pair>
        `);
      }
    });
    this.list.innerHTML = html.join('');

    this.list.querySelectorAll('input-select-operator-pair')
      .forEach(el => {
        el.addEventListener('operator-change', ev => {
          const { idx, op } = ev.detail;
          store.setOperator(idx, op);
        });
      });
  }

  computeAndShow() {
    const vals = store.operands
      .map(o => parseFloat(o.value))
      .filter(n => !isNaN(n));
    if (!vals.length) {
      this.resultEl.textContent = 'Result: 0';
      return;
    }
    let res = vals[0];
    for (let j = 1; j < vals.length; j++) {
      switch (this.selectedOps[j-1]) {
        case 'substract': res -= vals[j]; break;
        case 'multiply':  res *= vals[j]; break;
        case 'divide':    res = vals[j]!==0 ? res/vals[j] : NaN; break;
        default:           res += vals[j];
      }
    }
    this.resultEl.textContent = `Result: ${res}`;
  }

  saveLocally() {
    localStorage.setItem('operands', JSON.stringify(store.operands));
    localStorage.setItem('operators', JSON.stringify(store.operators));
    alert('✅ Saved locally');
  }
  restoreLocally() {
    store.operands  = JSON.parse(localStorage.getItem('operands')  || '[]');
    store.operators = JSON.parse(localStorage.getItem('operators') || '[]');
    store.notify();
    alert('🔄 Restored from localStorage');
  }
}

customElements.define('input-view', InputView);
