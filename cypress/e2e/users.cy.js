describe('The Users journey', () => {
  it('lists users with active loan counts from the menu', () => {
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Usuarios' }).click();

    cy.location('pathname').should('eq', '/usuarios');
    cy.findByRole('heading', { level: 1, name: 'Usuarios' }).should('be.visible');
    cy.findByText('Camila Rojas').should('be.visible');
    cy.findByText('Ignacio Fuentes').should('be.visible');
  });

  it('filters the list by name', () => {
    cy.visit('/usuarios');

    cy.findByLabelText('Buscar por nombre').type('Ignacio');

    cy.findByText('Ignacio Fuentes').should('be.visible');
    cy.findByText('Camila Rojas').should('not.exist');
  });

  it('opens a user detail with active loans and history', () => {
    cy.visit('/usuarios');

    cy.findByRole('link', { name: /Camila Rojas/i }).click();

    cy.location('pathname').should('eq', '/usuarios/u1');
    cy.findByRole('heading', { level: 1, name: 'Camila Rojas' }).should('be.visible');
    cy.findByRole('heading', { name: 'Préstamos activos' }).should('be.visible');
    cy.findByRole('heading', { name: 'Historial' }).should('be.visible');
    cy.findAllByText('Vencido').should('have.length.at.least', 1);
    cy.findAllByRole('link', { name: 'Tierra de nadie' }).first().should('be.visible');
  });

  it('opens the book detail from a user loan', () => {
    cy.visit('/usuarios/u1');

    cy.findAllByRole('link', { name: 'Tierra de nadie' }).first().click();

    cy.location('pathname').should('eq', '/libros/9788412345759');
    cy.findByRole('heading', { level: 1, name: 'Tierra de nadie' }).should('be.visible');
  });

  it('shows the empty active loans state for a user without loans', () => {
    cy.visit('/usuarios/u8');

    cy.findByRole('heading', { level: 1, name: 'Ignacio Fuentes' }).should('be.visible');
    cy.findByText('No tiene préstamos activos.').should('be.visible');
  });

  it('shows an error when the users list fails and allows retry', () => {
    cy.simulateBackendFailure('users');
    cy.visit('/usuarios');

    cy.findByRole('alert').should('be.visible');
    cy.window().then((win) => {
      win.localStorage.removeItem('mockFail');
    });
    cy.findByRole('button', { name: 'Reintentar' }).click();

    cy.findByText('Camila Rojas').should('be.visible');
  });
});
