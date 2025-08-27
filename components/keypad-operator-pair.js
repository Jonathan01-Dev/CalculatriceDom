// components/keypad-operator-pair.js
const tpl = document.createElement('template');
tpl.innerHTML = `
  <style>
    .operators {
      display: inline-flex;
      gap: 0.25rem;
      margin: 0 0.5rem;
    }
    .operators button {
      width: 2rem; height: 2rem;
      border: 1px solid #333;
      background: #fff;
      cursor: pointer;
      font-size: 1rem;
      line-height: 1;
    }
    .operators button.active,
    .operators button:hover {
      background: #333;
      color: #fff;
    }
  </style>
  <div class="operators">
    <button data-op="add">＋</button>
    <button data-op="substract">－</button>
    <button data-op="multiply">×</button>
    <button data-op="divide">÷</button>
  </div>
`;

export class KeypadOperatorPair extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode:'open' })
        .append(tpl.content.cloneNode(true));
  }
  connectedCallback() {
    this.idx = +this.getAttribute('data-i');
    this.selected = this.getAttribute('data-op') || 'add';
    const btns = this.shadowRoot.querySelectorAll('button');
    btns.forEach(b => {
      if (b.dataset.op === this.selected) b.classList.add('active');
      b.onclick = () => {
        this.selected = b.dataset.op;
        btns.forEach(x => x.classList.toggle('active', x===b));
        this.dispatchEvent(new CustomEvent('operator-change', {
          detail: { idx: this.idx, op: this.selected },
          bubbles: true
        }));
      };
    });
  }
}

customElements.define('keypad-operator-pair', KeypadOperatorPair);
