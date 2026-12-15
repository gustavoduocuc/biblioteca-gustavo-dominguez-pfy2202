describe('The Book detail journey', () => {
  it('opens a book from the catalog with its details', () => {
    cy.visit('/libros?genero=ciencia');

    cy.findByRole('heading', { level: 3, name: 'Átomos en movimiento' }).click();

    cy.location('pathname').should('eq', '/libros/9788420000015');
    cy.findByRole('heading', { level: 1, name: 'Átomos en movimiento' }).should('be.visible');
    cy.findByText('Carla Fuentes').should('be.visible');
    cy.findByText('ISBN 9788420000015').should('be.visible');
    cy.findByText(/Prestadas/).should('be.visible');
  });

});
