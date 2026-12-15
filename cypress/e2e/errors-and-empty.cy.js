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

  it('announces a book detail failure and recovers on retry', () => {
    cy.simulateBackendFailure('bookDetail');
    cy.visit('/libros/9788412345759');

    cy.findByRole('alert').should('be.visible');
    cy.window().then((win) => {
      win.localStorage.removeItem('mockFail');
    });
    cy.findByRole('button', { name: 'Reintentar' }).click();

    cy.findByRole('heading', { level: 1, name: 'Tierra de nadie' }).should('be.visible');
  });

  it('announces a user file failure and recovers on retry', () => {
    cy.simulateBackendFailure('userLoans');
    cy.visit('/usuarios/u1');

    cy.findByRole('alert').should('be.visible');
    cy.window().then((win) => {
      win.localStorage.removeItem('mockFail');
    });
    cy.findByRole('button', { name: 'Reintentar' }).click();

    cy.findByRole('heading', { level: 1, name: 'Camila Rojas' }).should('be.visible');
  });

  it('announces a users list failure from the menu', () => {
    cy.simulateBackendFailure('users');
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Usuarios' }).click();

    cy.location('pathname').should('eq', '/usuarios');
    cy.findByRole('alert').should('be.visible');
    cy.findByText('Camila Rojas').should('not.exist');
  });

  it('keeps the catalog usable when the genre list fails', () => {
    cy.simulateBackendFailure('genres');
    cy.visit('/libros');

    cy.findAllByRole('heading', { level: 3 }).should('have.length.at.least', 1);
    cy.findByLabelText('Género').should('contain', 'Todos los géneros');
  });
});
