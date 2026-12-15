describe('The Errors and empty states journey', () => {
  it('tells when a genre has no books', () => {
    cy.visit('/libros');

    cy.findByLabelText('Género').select('Ensayo');

    cy.findByText('No hay libros en este género.').should('be.visible');
    cy.findAllByRole('heading', { level: 3 }).should('have.length', 0);

    cy.visit('/libros?genero=ensayo');

    cy.findByText('No hay libros en este género.').should('be.visible');
  });

});
