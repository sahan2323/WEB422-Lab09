describe('Calculator', () => {
  beforeEach(() => {
    cy.visit('/');
  });

    function press(keys) {
    keys.forEach((key) => {
      cy.contains('button', key).click();
    });
  }

  it('adds 5 + 3 = 8', () => {
    press(['5', '+', '3', '=']);
    cy.get('#display').should('have.value', '8');
  });

  it('subtracts 10 - 4 = 6', () => {
    press(['1', '0', '-', '4', '=']);
    cy.get('#display').should('have.value', '6');
  });

  it('multiplies 6 * 7 = 42', () => {
    press(['6', '*', '7', '=']);
    cy.get('#display').should('have.value', '42');
  });

  it('divides 15 / 3 = 5', () => {
    press(['1', '5', '/', '3', '=']);
    cy.get('#display').should('have.value', '5');
  });
});