import { store } from '../store.js';
import '../components/keypad-operand-operator-pair.js';
import '../components/keypad-operator-pair.js';

class KeypadsView extends HTMLElement {
  constructor() {
    super();
    this.selectedOps = [];
  }

  connectedCallback() {
    this.innerHTML = `
      <h2>Keypad Operands</h2>
      <button id="add">➕ Add operand</button>
      <div id="list"></div>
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
      // on reprend exactement ce qui est dans store.operators,
      // ou 'add' si jamais il manque une case
      this.selectedOps = new Array(Math.max(0, ops.length - 1))
        .fill('add')
        .map((v, i) => store.operators[i] || v);

      this.render(ops);
      this.computeAndShow();
    });
  }

  render(ops) {
    this.list.innerHTML = '';
    ops.forEach((_, i) => {
      const block = document.createElement('div');
      block.className = 'operand-block';

      // 1) le keypad + contrôles
      const pad = document.createElement('keypad-operand-operator-pair');
      pad.dataset.i = i;
      block.appendChild(pad);

      // 2) si pas le dernier, on met les 4 boutons op en dessous
      if (i < ops.length - 1) {
        const op = document.createElement('keypad-operator-pair');
        op.dataset.i  = i;
        op.dataset.op = this.selectedOps[i];
        op.addEventListener('operator-change', e => {
          store.setOperator(i, e.detail.op);
        });
        block.appendChild(op);
      }

      this.list.appendChild(block);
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
    let r = vals[0];
    for (let j = 1; j < vals.length; j++) {
      switch (this.selectedOps[j-1]) {
        case 'substract': r -= vals[j]; break;
        case 'multiply':  r *= vals[j]; break;
        case 'divide':    r = vals[j]!==0 ? r/vals[j] : NaN; break;
        default:           r += vals[j];
      }
    }
    this.resultEl.textContent = `Result: ${r}`;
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

customElements.define('keypads-view', KeypadsView);
