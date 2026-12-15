describe('The Cross navigation journey', () => {
  it('goes from a book to its borrower and back to a book', () => {
    cy.visit('/libros/9788412345681');

    cy.findByRole('link', { name: 'Javier Muñoz' }).click();

    cy.location('pathname').should('eq', '/usuarios/u2');
    cy.findByRole('heading', { level: 1, name: 'Javier Muñoz' }).should('be.visible');

    cy.findByRole('link', { name: 'Tierra de nadie' }).first().click();

    cy.location('pathname').should('eq', '/libros/9788412345759');
    cy.findByRole('heading', { level: 1, name: 'Tierra de nadie' }).should('be.visible');
  });

});
