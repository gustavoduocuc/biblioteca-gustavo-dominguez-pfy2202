describe('The Home journey', () => {
  it('shows the main heading at the root', () => {
    cy.visit('/');

    cy.findByRole('heading', { level: 1, name: 'Lecturas para Todos' }).should('be.visible');
  });

  it('marks Inicio in the section menu', () => {
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' })
      .findByRole('link', { name: 'Inicio' })
      .should('have.attr', 'aria-current', 'page');
  });

  it('opens a section that is coming soon from the menu and goes back home', () => {
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Libros, próximamente' }).click();

    cy.location('pathname').should('eq', '/libros');
    cy.findByRole('heading', { level: 1, name: 'Libros' }).should('be.visible');
    cy.findByRole('status').should('contain.text', 'Esta sección estará disponible próximamente.');
    cy.findByRole('link', { name: 'Volver a Inicio' }).click();

    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Lecturas para Todos' }).should('be.visible');
  });

  it('shows the not found notice for an unknown address and goes back home', () => {
    cy.visit('/no-existe');

    cy.findByRole('heading', { level: 1, name: 'Página no encontrada' }).should('be.visible');
    cy.findByRole('link', { name: 'Volver a Inicio' }).click();

    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Lecturas para Todos' }).should('be.visible');
  });

  it('registers the mock service worker at the root', () => {
    cy.visit('/');
    cy.findByRole('heading', { level: 1, name: 'Lecturas para Todos' }).should('be.visible');

    cy.window()
      .its('navigator.serviceWorker.controller.scriptURL')
      .should('eq', `${Cypress.config('baseUrl')}/mockServiceWorker.js`);
  });
});
