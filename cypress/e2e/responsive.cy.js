// cypress/e2e/responsive.cy.js

describe('Non-functional : vérification de la responsivité sans scroll horizontal', () => {
  // Avant chaque test, on ouvre la page et on applique un zoom à 150%
  beforeEach(() => {
    cy.visit('index.html')
    cy.viewport(1920, 1080)
    cy.get('body').invoke('css', 'zoom', '150%')
  })

  // Toutes les largeurs que l’on veut tester
  const widths = [1086, 768, 480, 320, 57]

  widths.forEach((w) => {
    it(`devrait rester sans défilement horizontal à ${w}px de large`, () => {
      // On simule la fenêtre
      cy.viewport(w, 800)

      // Vérifier qu’il n’y a pas de scroll horizontal
      cy.window().then((win) => {
        const doc = win.document.documentElement
        expect(
          doc.scrollWidth,
          `scrollWidth (${doc.scrollWidth}) ≤ clientWidth (${doc.clientWidth})`
        ).to.be.lte(doc.clientWidth)
      })

      // Les conteneurs principaux doivent être visibles
      cy.get('header').should('be.visible')
      cy.get('.operands').should('be.visible')
      cy.get('.operand-group')
        .should('have.length.at.least', 1)
        .and('be.visible')
      cy.get('.operators').should('be.visible')
      cy.get('.result').should('be.visible')
      cy.get('.storage-buttons').should('be.visible')

      // Les inputs et outputs
      cy.get('#operand1').should('be.visible')
      cy.get('#operand2').should('be.visible')
      cy.get('#result').should('be.visible')

      // Tous les boutons des pavés
      cy.get('.keypad1 button').each(($btn) =>
        cy.wrap($btn).should('be.visible')
      )
      cy.get('.keypad2 button').each(($btn) =>
        cy.wrap($btn).should('be.visible')
      )
      // Boutons opérateurs et =
      cy.get('.operators button').each(($btn) =>
        cy.wrap($btn).should('be.visible')
      )
      cy.get('#equals').should('be.visible')
    })
  })
})
