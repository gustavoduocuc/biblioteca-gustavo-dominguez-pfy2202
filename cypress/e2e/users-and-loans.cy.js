describe('The Users and loans journey', () => {
  it('lists every user with the number of active loans', () => {
    cy.visit('/usuarios');

    cy.findByRole('heading', { level: 1, name: 'Usuarios' }).should('be.visible');
    cy.findAllByRole('link').filter('[href^="/usuarios/"]').should('have.length', 8);
    cy.findByRole('link', { name: /Javier Muñoz/i }).should('contain', '2 préstamos activos');
    cy.findByRole('link', { name: /Camila Rojas/i }).should('contain', '1 préstamo activo');
    cy.findByRole('link', { name: /Ignacio Fuentes/i }).should('contain', '0 préstamos activos');
  });

  it('finds users by name ignoring case', () => {
    cy.visit('/usuarios');

    cy.findByLabelText('Buscar por nombre').type('MATÍAS');

    cy.findByText('Matías Contreras').should('be.visible');
    cy.findByText('Camila Rojas').should('not.exist');
  });

  it('tells when no user matches the search', () => {
    cy.visit('/usuarios');

    cy.findByLabelText('Buscar por nombre').type('zzz');

    cy.findByText('No hay usuarios para mostrar.').should('be.visible');
    cy.findAllByRole('link').filter('[href^="/usuarios/"]').should('have.length', 0);
  });

});
