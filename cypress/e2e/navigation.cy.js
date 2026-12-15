describe('The Navigation journey', () => {
  it('shows the not found page under a known section', () => {
    cy.visit('/libros/a/b');

    cy.findByRole('heading', { level: 1, name: 'Página no encontrada' }).should('be.visible');
    cy.findByRole('link', { name: 'Volver a Inicio' }).click();

    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Lecturas para Todos' }).should('be.visible');
  });

  it('moves back and forward through the visited sections', () => {
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Libros' }).click();
    cy.location('pathname').should('eq', '/libros');
    cy.findByRole('heading', { level: 1, name: 'Libros' }).should('be.visible');

    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Usuarios' }).click();
    cy.location('pathname').should('eq', '/usuarios');
    cy.findByRole('heading', { level: 1, name: 'Usuarios' }).should('be.visible');

    cy.go('back');
    cy.location('pathname').should('eq', '/libros');
    cy.findByRole('navigation', { name: 'Secciones' })
      .findByRole('link', { name: 'Libros' })
      .should('have.attr', 'aria-current', 'page');

    cy.go('back');
    cy.location('pathname').should('eq', '/');
    cy.findByRole('navigation', { name: 'Secciones' })
      .findByRole('link', { name: 'Inicio' })
      .should('have.attr', 'aria-current', 'page');

    cy.go('forward');
    cy.location('pathname').should('eq', '/libros');
  });

  it('opens each known address directly', () => {
    cy.visit('/libros');
    cy.findByRole('heading', { level: 1, name: 'Libros' }).should('be.visible');

    cy.visit('/libros/9788412345759');
    cy.findByRole('heading', { level: 1, name: 'Tierra de nadie' }).should('be.visible');

    cy.visit('/usuarios');
    cy.findByRole('heading', { level: 1, name: 'Usuarios' }).should('be.visible');

    cy.visit('/usuarios/u1');
    cy.findByRole('heading', { level: 1, name: 'Camila Rojas' }).should('be.visible');
  });

  it('marks the current section on detail pages', () => {
    cy.visit('/libros/9788412345759');
    cy.findByRole('navigation', { name: 'Secciones' })
      .findByRole('link', { name: 'Libros' })
      .should('have.attr', 'aria-current', 'page');

    cy.visit('/usuarios/u1');
    cy.findByRole('navigation', { name: 'Secciones' })
      .findByRole('link', { name: 'Usuarios' })
      .should('have.attr', 'aria-current', 'page');
  });
});
