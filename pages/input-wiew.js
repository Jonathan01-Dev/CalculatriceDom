// pages/input-view.js
import { store } from '../store.js';

class InputView extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <h2>Input Operands</h2>
      <button id="add">➕ Add operand</button>
      <div id="list"></div>
    `;
    this.list = this.querySelector('#list');
    this.querySelector('#add').onclick = () => store.add();
    store.subscribe(ops => this.render(ops));
  }

  render(ops) {
    this.list.innerHTML = ops.map((v,i) => `
      <div data-i="${i}" class="row">
        <button class="del">🗑️</button>
        <input type="number" class="inp" value="${v}" />
      </div>
    `).join('');

    this.list.querySelectorAll('.row').forEach(row => {
      const i = +row.dataset.i;
      row.querySelector('.del').onclick = () => store.remove(i);
      row.querySelector('.inp').oninput = e => store.update(i, e.target.value);
    });
  }
}

customElements.define('input-view', InputView);
