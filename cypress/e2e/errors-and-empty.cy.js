describe('The Errors and empty states journey', () => {
  it('tells when a genre has no books', () => {
    cy.visit('/libros');

    cy.findByLabelText('Género').select('Ensayo');

    cy.findByText('No hay libros en este género.').should('be.visible');
    cy.findAllByRole('heading', { level: 3 }).should('have.length', 0);

    cy.visit('/libros?genero=ensayo');

    cy.findByText('No hay libros en este género.').should('be.visible');
  });

  it('announces a catalog failure and recovers on retry', () => {
    cy.simulateBackendFailure('booksByGenre');
    cy.visit('/libros');

    cy.findByRole('alert').should('be.visible');
    cy.window().then((win) => {
      win.localStorage.removeItem('mockFail');
    });
    cy.findByRole('button', { name: 'Reintentar' }).click();

    cy.findAllByRole('heading', { level: 3 }).should('have.length.at.least', 1);
  });

});
