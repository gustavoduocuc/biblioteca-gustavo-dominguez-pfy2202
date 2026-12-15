describe('The Navigation journey', () => {
  it('shows the not found page under a known section', () => {
    cy.visit('/libros/a/b');

    cy.findByRole('heading', { level: 1, name: 'Página no encontrada' }).should('be.visible');
    cy.findByRole('link', { name: 'Volver a Inicio' }).click();

    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Lecturas para Todos' }).should('be.visible');
  });

});
