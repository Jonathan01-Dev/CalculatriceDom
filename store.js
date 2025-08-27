export const store = {
  operands: [],          // [{ name: string, value: string }, …]
  operators: [],         // tableau des opérateurs sélectionnés
  subs: [],

  subscribe(fn) {
    this.subs.push(fn);
    fn(this.operands);   // on transmet toujours les operands
  },

  notify() {
    this.subs.forEach(fn => fn(this.operands));
  },

  add() {
    const name = prompt("Nom de l’opérande ?");
    if (!name) return;
    this.operands.push({ name, value: "" });
    // ajouter un opérateur par défaut pour la nouvelle paire
    this.operators.push('add');
    this.notify();
  },

  remove(i) {
    this.operands.splice(i, 1);
    this.operators.splice(i, 1);
    this.notify();
  },

  update(i, val) {
    this.operands[i].value = val;
    this.notify();
  },

  setOperator(i, op) {
    this.operators[i] = op;
    this.notify();
  }
};
