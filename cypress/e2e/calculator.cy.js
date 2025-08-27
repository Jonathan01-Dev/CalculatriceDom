describe('Calculatrice - Vue Keypad', () => {
  // Utilitaires pour cibler le shadow DOM imbriqué
  const getKeypadsView = () => {
    // On traverse le shadowRoot de layout-component, puis on cible keypads-view (qui N'A PAS de shadowRoot)
    return cy.get('layout-component', { timeout: 10000 }).should('exist')
      .shadow()
      .find('main', { timeout: 10000 }).should('exist')
      .find('keypads-view', { timeout: 10000 }).should('exist');
  };

  beforeEach(() => {
    cy.visit('/#/keypads');
    cy.window().then((win) => win.localStorage.clear());
  });

  it('ajoute deux opérandes, saisit des valeurs via le keypad et effectue une addition', () => {
    // Mock du prompt pour retourner des noms d'opérandes
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B', 'C'][call++]);
    });
    getKeypadsView().then((keypadsView) => {
      // Ajouter trois opérandes
      cy.wrap(keypadsView).find('button#add').click();
      cy.wrap(keypadsView).find('button#add').click();
      cy.wrap(keypadsView).find('button#add').click();
      // Vérifier qu'il y a 3 blocs d'opérandes
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').should('have.length', 3);

      // Saisir 12 dans le premier opérande
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(0).shadow().find('.digit').contains('1').click();
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(0).shadow().find('.digit').contains('2').click();
      // Saisir 8 dans le deuxième opérande
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(1).shadow().find('.digit').contains('8').click();
      // Saisir 5 dans le troisième opérande
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(2).shadow().find('.digit').contains('5').click();

      // Par défaut, les opérateurs sont des additions
      // Le résultat doit être 12 + 8 + 5 = 25
      cy.wrap(keypadsView).find('.result').should('contain', 'Result: 25');
    });
  });

  it('change l\'opérateur entre les opérandes et vérifie le résultat', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B', 'C'][call++]);
    });
    getKeypadsView().then((keypadsView) => {
      // Ajouter trois opérandes
      cy.wrap(keypadsView).find('button#add').click();
      cy.wrap(keypadsView).find('button#add').click();
      cy.wrap(keypadsView).find('button#add').click();
      // Saisir 10, 2, 3
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(0).shadow().find('.digit').contains('1').click();
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(0).shadow().find('.digit').contains('0').click();
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(1).shadow().find('.digit').contains('2').click();
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(2).shadow().find('.digit').contains('3').click();

      // Changer le premier opérateur en multiplication
      cy.wrap(keypadsView).find('keypad-operator-pair').eq(0).shadow().find('button[data-op="multiply"]').click();
      // Changer le second opérateur en soustraction
      cy.wrap(keypadsView).find('keypad-operator-pair').eq(1).shadow().find('button[data-op="substract"]').click();

      // Résultat attendu : (10 * 2) - 3 = 17
      cy.wrap(keypadsView).find('.result').should('contain', 'Result: 17');
    });
  });

  it('supprime un opérande et vérifie la mise à jour du résultat', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B'][call++]);
    });
    getKeypadsView().then((keypadsView) => {
      // Ajouter deux opérandes
      cy.wrap(keypadsView).find('button#add').click();
      cy.wrap(keypadsView).find('button#add').click();
      // Saisir 7 et 5
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(0).shadow().find('.digit').contains('7').click();
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(1).shadow().find('.digit').contains('5').click();
      // Résultat attendu : 7 + 5 = 12
      cy.wrap(keypadsView).find('.result').should('contain', 'Result: 12');
      // Supprimer le deuxième opérande
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(1).shadow().find('button.del').click();
      // Résultat attendu : 7
      cy.wrap(keypadsView).find('.result').should('contain', 'Result: 7');
    });
  });

<<<<<<< HEAD
<<<<<<< HEAD

=======
  it('concatène plusieurs chiffres sur le premier opérande', () => {
    cy.get('#operand1').clear();
    cy.get('.keypad1 button').contains('1').click();
    cy.get('.keypad1 button').contains('2').click();
    cy.get('.keypad1 button').contains('3').click();
    cy.get('#operand1').should('have.value', '123');
=======
  it('sauvegarde et restaure les valeurs localement', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B'][call++]);
    });
    getKeypadsView().then((keypadsView) => {
      // Ajouter deux opérandes
      cy.wrap(keypadsView).find('button#add').click();
      cy.wrap(keypadsView).find('button#add').click();
      // Saisir 4 et 6
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(0).shadow().find('.digit').contains('4').click();
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(1).shadow().find('.digit').contains('6').click();
      // Sauvegarder
      cy.wrap(keypadsView).find('button#save').click();
      // Vider les valeurs
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(0).shadow().find('button.clear').click();
      cy.wrap(keypadsView).find('keypad-operand-operator-pair').eq(1).shadow().find('button.clear').click();
      cy.wrap(keypadsView).find('.result').should('contain', 'Result: 0');
      // Restaurer
      cy.wrap(keypadsView).find('button#restore').click();
      // Résultat attendu : 4 + 6 = 10
      cy.wrap(keypadsView).find('.result').should('contain', 'Result: 10');
    });
  });
});

describe('Calculatrice - Vue Input', () => {
  // Utilitaires pour cibler le shadow DOM imbriqué
  const getInputView = () => {
    return cy.get('layout-component', { timeout: 10000 }).should('exist')
      .shadow()
      .find('main', { timeout: 10000 }).should('exist')
      .find('input-view', { timeout: 10000 }).should('exist');
  };

  beforeEach(() => {
    cy.visit('/#/input');
    cy.window().then((win) => win.localStorage.clear());
>>>>>>> develop
  });

  it('ajoute deux opérandes, saisit des valeurs via les inputs et effectue une addition', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B', 'C'][call++]);
    });
    getInputView().then((inputView) => {
      // Ajouter trois opérandes
      cy.wrap(inputView).find('button#add').click();
      cy.wrap(inputView).find('button#add').click();
      cy.wrap(inputView).find('button#add').click();
      // Vérifier qu'il y a 3 blocs d'opérandes
      cy.wrap(inputView).find('input-select-operand-pair').should('have.length', 3);

      // Saisir 12 dans le premier opérande
      cy.wrap(inputView).find('input-select-operand-pair').eq(0).shadow().find('input').type('12');
      // Saisir 8 dans le deuxième opérande
      cy.wrap(inputView).find('input-select-operand-pair').eq(1).shadow().find('input').type('8');
      // Saisir 5 dans le troisième opérande
      cy.wrap(inputView).find('input-select-operand-pair').eq(2).shadow().find('input').type('5');

      // Par défaut, les opérateurs sont des additions
      // Le résultat doit être 12 + 8 + 5 = 25
      cy.wrap(inputView).find('.result').should('contain', 'Result: 25');
    });
  });

  it('change l\'opérateur entre les opérandes et vérifie le résultat', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B', 'C'][call++]);
    });
    getInputView().then((inputView) => {
      // Ajouter trois opérandes
      cy.wrap(inputView).find('button#add').click();
      cy.wrap(inputView).find('button#add').click();
      cy.wrap(inputView).find('button#add').click();
      // Saisir 10, 2, 3
      cy.wrap(inputView).find('input-select-operand-pair').eq(0).shadow().find('input').type('10');
      cy.wrap(inputView).find('input-select-operand-pair').eq(1).shadow().find('input').type('2');
      cy.wrap(inputView).find('input-select-operand-pair').eq(2).shadow().find('input').type('3');

      // Changer le premier opérateur en multiplication
      cy.wrap(inputView).find('input-select-operator-pair').eq(0).shadow().find('select.op').select('multiply');
      // Changer le second opérateur en soustraction
      cy.wrap(inputView).find('input-select-operator-pair').eq(1).shadow().find('select.op').select('substract');

      // Résultat attendu : (10 * 2) - 3 = 17
      cy.wrap(inputView).find('.result').should('contain', 'Result: 17');
    });
  });

  it('supprime un opérande et vérifie la mise à jour du résultat', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B'][call++]);
    });
    getInputView().then((inputView) => {
      // Ajouter deux opérandes
      cy.wrap(inputView).find('button#add').click();
      cy.wrap(inputView).find('button#add').click();
      // Saisir 7 et 5
      cy.wrap(inputView).find('input-select-operand-pair').eq(0).shadow().find('input').type('7');
      cy.wrap(inputView).find('input-select-operand-pair').eq(1).shadow().find('input').type('5');
      // Résultat attendu : 7 + 5 = 12
      cy.wrap(inputView).find('.result').should('contain', 'Result: 12');
      // Supprimer le deuxième opérande
      cy.wrap(inputView).find('input-select-operand-pair').eq(1).shadow().find('button.del').click();
      // Résultat attendu : 7
      cy.wrap(inputView).find('.result').should('contain', 'Result: 7');
    });
  });

  it('sauvegarde et restaure les valeurs localement', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A', 'B'][call++]);
    });
    getInputView().then((inputView) => {
      // Ajouter deux opérandes
      cy.wrap(inputView).find('button#add').click();
      cy.wrap(inputView).find('button#add').click();
      // Saisir 4 et 6
      cy.wrap(inputView).find('input-select-operand-pair').eq(0).shadow().find('input').type('4');
      cy.wrap(inputView).find('input-select-operand-pair').eq(1).shadow().find('input').type('6');
      // Sauvegarder
      cy.wrap(inputView).find('button#save').click();
      // Vider les valeurs
      cy.wrap(inputView).find('input-select-operand-pair').eq(0).shadow().find('button.clear').click();
      cy.wrap(inputView).find('input-select-operand-pair').eq(1).shadow().find('button.clear').click();
      cy.wrap(inputView).find('.result').should('contain', 'Result: 0');
      // Restaurer
      cy.wrap(inputView).find('button#restore').click();
      // Résultat attendu : 4 + 6 = 10
      cy.wrap(inputView).find('.result').should('contain', 'Result: 10');
    });
  });
});

describe('Composants de résultat - couverture 100%', () => {
  const getResultView = () => {
    return cy.get('layout-component', { timeout: 10000 }).should('exist')
      .shadow()
      .find('main', { timeout: 10000 }).should('exist')
      .find('result-view', { timeout: 10000 }).should('exist');
  };

  beforeEach(() => {
    cy.visit('/#/result');
    cy.window().then((win) => win.localStorage.clear());
  });

  it('ajoute un opérande et interagit avec input-select-operand-result-pair', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['A'][call++]);
    });
    getResultView().then((resultView) => {
      cy.wrap(resultView).find('button#add').click();
      cy.wrap(resultView).find('input-select-operand-result-pair').should('have.length', 1);
      // Saisir une valeur
      cy.wrap(resultView).find('input-select-operand-result-pair').eq(0).shadow().find('input.inp').type('42');
      // Vérifier le résultat
      cy.wrap(resultView).find('input-select-operand-result-pair').eq(0).shadow().find('output.res').should('have.text', '42');
    });
  });

  it('ajoute un opérande et interagit avec keypad-operand-result-pair', () => {
    let call = 0;
    cy.window().then(win => {
      cy.stub(win, 'prompt').callsFake(() => ['B'][call++]);
    });
    getResultView().then((resultView) => {
      cy.wrap(resultView).find('button#add').click();
      cy.wrap(resultView).find('keypad-operand-result-pair').should('have.length', 1);
      // Simuler une mise à jour du store (valeur 99)
      cy.window().then(win => {
        win.store.update(0, '99');
      });
      // Vérifier le résultat
      cy.wrap(resultView).find('keypad-operand-result-pair').eq(0).shadow().find('.display').should('have.text', '99');
      cy.wrap(resultView).find('keypad-operand-result-pair').eq(0).shadow().find('output').should('have.text', '99');
    });
  });
>>>>>>> develop
});